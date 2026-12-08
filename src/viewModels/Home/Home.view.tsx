import { Text, FlatList } from "react-native"
import { AppButton } from "../../shared/components/AppButton"
import { useUserStore } from "../../shared/store/user-store";
import { SafeAreaView } from "react-native-safe-area-context";
import { HomeHeader } from "./components/Header";

export const HomeView = () => {

    const {logout} = useUserStore();

    return(
        <SafeAreaView edges={["top"]} className="flex-1">
            <FlatList 
                data={[]} 
                renderItem={() => <></>}
                ListHeaderComponent={<HomeHeader />}
                contentContainerClassName="px-[16px] pb-[120px]"
            />
                <AppButton 
                    variant="filled" 
                    onPress={logout}
                    leftIcon={"log-out-outline"}
                >
                    Logout
                </AppButton>

        </SafeAreaView>
    )
}