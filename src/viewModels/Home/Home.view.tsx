import { Text, FlatList, TouchableOpacity } from "react-native"
import { AppButton } from "../../shared/components/AppButton"
import { useUserStore } from "../../shared/store/user-store";
import { SafeAreaView } from "react-native-safe-area-context";
import { HomeHeader } from "./components/Header";
import { SearchInput } from "./components/SearchInput";
import { ProductInterface } from "../../shared/interfaces/product";
import { ProductCard } from "./components/ProductCard";

export const HomeView = () => {

    const {logout} = useUserStore();

    const productsList: ProductInterface[] = [
        {
            "id": 0,
            "value": "string",
            "name": "Produto 01",
            "description": "string",
            "photo": "string",
            "height": "string",
            "width": "string",
            "weight": "string",
            "averageRating": 0,
            "views": 0,
            "ratingCount": 0,
            "categoryId": 0,
            "category": {
                "id": 0,
                "name": "string"
            },
            "createdAt": "string",
            "updatedAt": "string",
            "deletedAt": "string"
        }, {
            "id": 1,
            "value": "string",
            "name": "Produto 02",
            "description": "string2",
            "photo": "string",
            "height": "string",
            "width": "string",
            "weight": "string",
            "averageRating": 0,
            "views": 0,
            "ratingCount": 0,
            "categoryId": 0,
            "category": {
                "id": 0,
                "name": "string"
            },
            "createdAt": "string",
            "updatedAt": "string",
            "deletedAt": "string"
        }
    ]

    return(
        <SafeAreaView edges={["top"]} className="flex-1">
            <FlatList 
                data={productsList} 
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