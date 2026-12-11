import { tokens } from "@/helpers/tokens"
import { createStore, useSelector } from "@tanstack/react-store"
import { StyleSheet, Text } from "react-native"
import Animated, {
  SlideInDown,
  SlideOutDown,
} from "react-native-reanimated";
import Show from "./Show"
import { useEffect } from "react";

type ToastStore = {
    isVisible: boolean
    title: string
    kind: 'info' | 'ok' | 'err'
}
export const toastStore = createStore<ToastStore>({
    isVisible: false,
    title: '',
    kind: 'info'
})

export const openToast = (kind: 'info' | 'ok' | 'err', title: string) => toastStore.setState((prev) => ({
    ...prev,
    isVisible: true,
    title,
    kind
}))

export const closeToast = () => toastStore.setState(() => ({
    isVisible: false,
    title: '',
    kind: 'info'
}))

export default function Toast() {
    toastStore.subscribe((state) => {
        if (state.isVisible === true) {
            const id = setTimeout(() => closeToast(), 2000)
            return () => clearTimeout(id)
        }
    })
    const title = useSelector(toastStore, (state) => state.title)
    const isVisible = useSelector(toastStore, (state) => state.isVisible)
    const kind = useSelector(toastStore, (state) => state.kind)
    return (
        <Show when={isVisible}>
            <Animated.View
                style={styles.wrapper}
                entering={SlideInDown}
                exiting={SlideOutDown}
            >
                <Text style={styles.title}>{title}</Text>
            </Animated.View>
        </Show>
    )
}

const styles = StyleSheet.create({
    wrapper: {
        position: 'absolute',
        bottom: 160,
        alignSelf: 'center',
        width: '60%',
        backgroundColor: tokens.color.placeholder.gray,
        borderColor: tokens.color.placeholder.black,
        borderWidth: tokens.borderWidth.lg,
        borderRadius: tokens.radius.sm,
        paddingHorizontal: tokens.spacing.xl,
        paddingVertical: tokens.spacing.lg,
    },
    title: {
        color: tokens.color.placeholder.black,
        fontSize: tokens.fontSize.md,
        textAlign: 'center',
    },
})
