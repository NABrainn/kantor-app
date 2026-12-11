import { tokens } from "@/helpers/tokens"
import { ComponentRef, useRef } from "react"
import { KeyboardTypeOptions, Pressable, StyleSheet, Text, TextInput, View } from "react-native"
import type { StyleProp, TextStyle } from "react-native"
import Show from "./Show"

type TextFieldProps = {
    label?: string,
    value: string | undefined,
    placeholder: string,
    onChange: (text: string) => void,
    keyboardType: KeyboardTypeOptions | undefined
    inputStyle?: StyleProp<TextStyle>
    editable?: boolean
}

export default function TextField({ onChange, value, label, placeholder, keyboardType, inputStyle, editable }: TextFieldProps) {
    const textInputRef = useRef<ComponentRef<typeof TextInput>>(null)
    return (
        <View style={styles.wrapper}>
            <Show when={label !== undefined}>
                <Pressable onPress={() => textInputRef.current?.focus()}>
                    <Text>{label}</Text>
                </Pressable>
            </Show>
            <TextInput
                keyboardType={keyboardType}
                editable={editable}
                ref={textInputRef}
                placeholder={placeholder}
                style={[styles.textInput, inputStyle]}
                value={value}
                onChangeText={(text) => onChange(text)}
            />
        </View>
    )
}

const styles = StyleSheet.create({
    wrapper: {
        gap: tokens.spacing.sm
    },
    textInput: {
        backgroundColor: tokens.color.placeholder.white,
        borderColor: tokens.color.placeholder.black,
        borderWidth: tokens.borderWidth.lg,
        borderRadius: tokens.radius.md,
        color: tokens.color.placeholder.black
    }
})
