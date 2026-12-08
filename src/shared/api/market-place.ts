import axios, { AxiosInstance } from "axios";
import { Platform } from "react-native";
import AsyncStorage from '@react-native-async-storage/async-storage';
import { useUserStore } from "../store/user-store";
import { Toast } from "toastify-react-native";
import { Ionicons } from "@expo/vector-icons";

const getBaseUrl = () => {
    return Platform.select({
        ios: 'http://localhost:3001',
        android: 'http://10.0.2.2:3001',
    })
}

export const baseURL = getBaseUrl();

export class MarketPlaceApiClient {
    private instance: AxiosInstance;
    private isRefreshing = false;

    constructor() {
        this.instance = axios.create({
            baseURL,
        });

        this.setupInterceptors();
    }
    getInstance(){
        return this.instance;
    }

    private setupInterceptors() {
        this.instance.interceptors.request.use(async (config) => {
            const userData = await AsyncStorage.getItem('marketplace-auth');

            if (userData) {
                
                const { state: {token} } = JSON.parse(userData);

                if(token) {
                    config.headers.Authorization = `Bearer ${token}`
                }
            }
            return config;
        },
        (error) => {
            return Promise.reject(error);
        }   
        )

        this.instance.interceptors.response.use(
            (response) => response,
            async (error) => {
                const originalRequest = error.config;

                if(
                    error.response?.status === 401 && 
                    error.response?.data?.message === "Token jwt expirado" &&
                    !this.isRefreshing
                ) {
                    this.isRefreshing = true;
                    try {
                        const userData = await AsyncStorage.getItem('marketplace-auth');
                        if(!userData){
                            throw new Error("Usuário não autenticado.")
                        }

                        const {
                            state: {refreshToken},
                        } = JSON.parse(userData);

                        if(!refreshToken){
                            throw new Error("Refresh Token não encontrado.")
                        }

                        const { data: response} = await this.instance.post('/auth/refresh', {
                            refreshToken,
                        });

                        const currentUserData = JSON.parse(userData)

                        currentUserData.state.token = response.token;
                        currentUserData.state.refreshToken = response.refreshToken;

                        await AsyncStorage.setItem('marketplace-auth', JSON.stringify(currentUserData));

                        originalRequest.headers.Authorization = `Bearer ${response.token}`;

                        return await this.instance(originalRequest);

                    } catch (error) {
                        this.handleUnauthorized();
                        return Promise.reject(new Error("Sessão expirada, faça login novamente."));
                    } finally {
                        this.isRefreshing = false;
                    }
                }

                if(error.response && error.response.data) {
                    // return Promise.reject(new Error(error.response.data.message));
                    return Promise.reject(
                        Toast.error(
                            error.response.data.message, "top", 4000));
                } else {
                    return Promise.reject(new Error("Falha na requisição."));
                }

            }
        )
    }

    private async handleUnauthorized() {

        const { logout } = useUserStore.getState();

        delete this.instance.defaults.headers.common['Authorization'];

        await logout();
    }
}

export const marketPlaceApiClient = new MarketPlaceApiClient().getInstance();
