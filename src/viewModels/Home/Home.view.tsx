import { FlatList, RefreshControl } from "react-native"
import { AppButton } from "../../shared/components/AppButton"
import { useUserStore } from "../../shared/store/user-store";
import { SafeAreaView } from "react-native-safe-area-context";
import { HomeHeader } from "./components/Header";
import { SearchInput } from "./components/SearchInput";
import { ProductCard } from "./components/ProductCard";
import { FC } from "react";
import { useHomeViewModel } from "./useHome.viewModel";
import { Footer } from "./components/Footer";
import { colors } from "../../styles/colors";

export const HomeView: FC<ReturnType<typeof useHomeViewModel>> = ({
    products,
    handleEndReached,
    isLoading,
    hasNextPage,
    handleRefresh,
    isFetchingNextPage,
    isRefetching
}) => {

    const {logout} = useUserStore();

    return(
        <SafeAreaView edges={["top"]} className="flex-1">
            <FlatList 
                data={products} 
                renderItem={({item}) => <ProductCard product={item} />}
                keyExtractor={({id}) => `product-list-item-${id}`}
                numColumns={2}
                onEndReached={handleEndReached}
                ListFooterComponent={
                    <Footer isLoading={hasNextPage && Boolean(isLoading || isFetchingNextPage)} />
                }
                columnWrapperStyle={{
                    justifyContent: "space-between",
                }}
                ListHeaderComponent={() => (
                    <>
                        <HomeHeader />
                        <SearchInput />
                    </>
                )}
                contentContainerClassName="px-[16px] pb-[120px]"
                refreshControl={<RefreshControl 
                    refreshing={isRefetching} 
                    colors={[colors["purple-base"]]}
                    tintColor={colors["purple-base"]}
                    onRefresh={handleRefresh} /> }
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