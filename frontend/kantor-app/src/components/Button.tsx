import { Pressable, View, Text } from "react-native"

type ButtonProps = {
    title: string,
    onPress: () => void
}

export default function Button({ title, onPress }: ButtonProps) {
    return (
        <Pressable onPress={(event) => onPress()}>
            <View>
                <Text>{ title }</Text>
            </View>
        </Pressable>
    )
}
