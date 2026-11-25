import { useMutation } from "@tanstack/react-query";
import * as authService from "../../services/auth.service";
import { RegisterHttpParams } from "../../interfaces/http/register";
import { AuthResponse } from "../../interfaces/http/auth-response";
import { useUserStore } from "../../store/user-store";

interface UserRegisterMutationParams {
    onSuccess?: () => void
}

export const useRegisterMutation = ({ onSuccess }: UserRegisterMutationParams = {}) => {

    const { setSession } = useUserStore();

    const mutation = useMutation({
        // mutationFn espera receber uma funcao que retorna uma promise
        mutationFn: (userData: RegisterHttpParams) => authService.register(userData),
        onSuccess: (response) => {
            setSession({
                user: response.user,
                token: response.token,
                refreshToken: response.refreshToken
            });
            onSuccess?.();
        },
        onError: (error) => {
            console.log(error);
        }
    })

    return mutation
}