import { Text, FlatList, TouchableOpacity } from "react-native"
import { AppButton } from "../../shared/components/AppButton"
import { useUserStore } from "../../shared/store/user-store";
import { SafeAreaView } from "react-native-safe-area-context";
import { HomeHeader } from "./components/Header";
import { SearchInput } from "./components/SearchInput";
import { ProductInterface } from "../../shared/interfaces/product";
import { ProductCard } from "./components/ProductCard";
import { FC } from "react";
import { useHomeViewModel } from "./useHome.viewModel";

export const HomeView: FC<ReturnType<typeof useHomeViewModel>> = ({
    products
}) => {

    const {logout} = useUserStore();


    return(
        <SafeAreaView edges={["top"]} className="flex-1">
            <FlatList 
                data={products} 
                renderItem={({item}) => <ProductCard product={item} />}
                keyExtractor={({id}) => `product-list-item-${id}`}
                ListHeaderComponent={() => (
                    <>
                        <HomeHeader />
                        <SearchInput />
                    </>
                )}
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