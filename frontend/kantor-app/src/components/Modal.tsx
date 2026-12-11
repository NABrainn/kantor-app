import { SafeAreaView } from "react-native-safe-area-context"
import { Modal as RNModal, StyleSheet, View } from "react-native"
import { ReactNode } from "react"
import Button from "./Button"
import { tokens } from "@/helpers/tokens"
import Crossmark from "./Crossmark"

type ModalProps = {
    isVisible: boolean,
    children: ReactNode,
    requestClose: () => void
}

export default function Modal({ isVisible, children, requestClose }: ModalProps) {
    return (
        <SafeAreaView>
            <RNModal
                animationType="slide"
                transparent={true}
                visible={isVisible}
                backdropColor={tokens.color.placeholder.black}
            >
                <View style={[styles.wrapper]}>
                    <View style={[styles.modal]}>
                        <View style={[styles.actions]}>
                            <Crossmark onPress={() => requestClose()}/>
                        </View>
                        {children}
                    </View>
                </View>
            </RNModal>
        </SafeAreaView>
    )
}

const styles = StyleSheet.create({
    wrapper: {
        flex: 1,
        justifyContent: 'center',
        alignItems: 'center',
        backgroundColor: 'rgba(0, 0, 0, 0.7)',
    },

    modal: {
        borderRadius: tokens.radius.sm,
        backgroundColor: tokens.color.placeholder.white,
        minWidth: 300,
        boxShadow: '1px 1px 4px black',
        padding: tokens.spacing.xl
    },
    actions: {
        flexDirection: 'row-reverse'
    }
})
