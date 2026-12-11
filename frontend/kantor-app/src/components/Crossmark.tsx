import { Pressable, StyleSheet } from "react-native";
import Entypo from '@expo/vector-icons/Entypo';

type CrossmarkProps = {
    onPress: () => void
}
export default function Crossmark({ onPress }: CrossmarkProps) {
    return (
        <Pressable onPress={onPress}>
                <Entypo name="cross" size={30} color="black" />
        </Pressable>
    )
}
