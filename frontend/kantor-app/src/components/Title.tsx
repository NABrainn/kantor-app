import { tokens } from "@/helpers/tokens";
import { StyleSheet, Text } from "react-native";
type TitleProps = {
    text: string
}
export default function Title({text}: TitleProps) {
    return (
        <Text style={[styles.title]}>{text}</Text>
    )
}
const styles = StyleSheet.create({
    title: {
        fontSize: tokens.fontSize.xl,
        fontWeight: tokens.weight.bold
    }
})
