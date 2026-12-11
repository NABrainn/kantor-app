import { tokens } from "@/helpers/tokens"
import type { ReactNode } from "react"
import { Pressable, View, Text, StyleSheet } from "react-native"

type ButtonProps = {
    title: string,
    disabled?: boolean,
    onPress: () => void
    renderIcon?: (color: string) => ReactNode
}

export default function Button({ title, onPress, disabled, renderIcon }: ButtonProps) {
    const color = disabled ? tokens.color.placeholder.black : tokens.color.placeholder.white

    return (
        <Pressable
            onPress={() => onPress()}
            disabled={disabled}
            accessibilityRole="button"
            accessibilityLabel={title}
        >
            <View style={[
                styles.view,
                {
                    backgroundColor: disabled ? tokens.color.placeholder.gray : tokens.color.placeholder.black
                }
            ]}>
                {renderIcon?.(color) ?? <Text style={[styles.text, { color }]}>{title}</Text>}
            </View>
        </Pressable>
    )
}

const styles = StyleSheet.create({
    view: {
        borderColor: tokens.color.placeholder.black,
        borderWidth: tokens.borderWidth.lg,
        borderRadius: tokens.radius.md,
        padding: tokens.spacing.sm
    },
    text: {
        textAlign: 'center',
    }
})
