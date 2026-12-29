import { FC } from "react"
import { View, Text, ActivityIndicator } from "react-native"
import { colors } from "../../../../styles/colors";

interface FooterParms {
    isLoading: boolean
}

export const Footer:FC<FooterParms> = ({isLoading}) => {

    if(!isLoading){
        return null;
    }

    return (
        <View>
            <ActivityIndicator size={"small"} color={colors["purple-base"]} />
        </View>
    )
}