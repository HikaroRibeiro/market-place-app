import { View, Text } from "react-native";
import { useUserStore } from "../../../shared/store/user-store";
import { AppButton } from "../../../shared/components/AppButton";


export default function Home() {

    const {logout} = useUserStore();

    return (
        <View className="flex-1 items-center justify-center">
            <Text className="text-blue-base">Home</Text>
            <View className="w-[120px] h-[120px] rounded-[12px] bg-shape items-center justify-center self-center mb-8">
                <AppButton 
                    variant="filled" 
                    onPress={logout}
                    leftIcon={"log-out-outline"}
                >
                    Logout
                </AppButton>
            </View>
        </View>
    );
}