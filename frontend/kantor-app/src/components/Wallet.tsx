import { StyleSheet, Text, View } from "react-native"
import { tokens } from "@/helpers/tokens"
import { formatAmount } from "@/helpers/format-amount"
import { Balance } from "@/data/responses/shared/wallet"
import Switch from "./Switch"
import Match from "./Match"
import { Tagged } from "@/data/tagged"
import Button from "./Button"
import { Remote } from "@/data/remote-data"
import Modal from "./Modal"

type Primary = Tagged<'primary'> & {
    onTopUp: () => Promise<void>
}

type Secondary = Tagged<'secondary'> & {
    onBuy: () => Promise<void>
    onSell: () => Promise<void>
}

type WalletProps = Remote & {
    title: string,
    balance?: Balance,
    actions?: Primary | Secondary
}

export default function Wallet({
    title,
    isLoading,
    error,
    balance,
    actions
}: WalletProps) {
    if (isLoading) {
        return (
            <View style={[styles.wrapper]}>
                <Text style={[styles.title]}>Wczytuję saldo aktualne...</Text>
                <View style={[styles.amount]}>
                    <Text>Chwilę to potrwa</Text>
                </View>
            </View>
        )
    }
    if (Boolean(error)) {
        return (
            <View style={[styles.wrapper]}>
                <Text style={[styles.title]}>{ title}</Text>
                <View style={[styles.amount]}>
                    <Text>Coś poszło nie tak.</Text>
                </View>
            </View>
        )
    }
    if (!balance || !actions) {
        return null
    }
    return (
        <View style={[styles.wrapper]}>
            <View>
                <Text style={[styles.title]}>{title}</Text>
                <Text style={[styles.amount]}>{formatAmount(balance.amount ?? 0, balance.currency ?? 'PLN')}</Text>
            </View>
            <View style={[styles.actions]}>
                <Switch>
                    <Match when={actions.kind === 'primary'}>
                        <Button
                            title='Zasil saldo'
                            onPress={() => {(actions as Primary).onTopUp()}}
                    />
                    </Match>
                    <Match when={actions.kind === 'secondary'}>
                        <Button
                            title='Kup'
                            onPress={() => {(actions as Secondary).onBuy()}}
                        />
                        <Button
                            title='Sprzedaj'
                            onPress={() => {(actions as Secondary).onSell()}}
                        />
                    </Match>
                </Switch>
            </View>
        </View>
    )
}

const styles = StyleSheet.create({
    wrapper: {
        borderWidth: tokens.borderWidth.lg,
        borderColor: tokens.color.placeholder.black,
        width: 150,
        borderRadius: tokens.radius.lg,
        padding: tokens.spacing.lg,
        minHeight: 80,
        alignItems: 'center',
        justifyContent: 'center',
        backgroundColor: tokens.color.placeholder.gray,
        gap: tokens.spacing.sm
    },
    title: {
        textAlign: 'center',
        fontWeight: tokens.weight.semibold
    },
    amount: {
        textAlign: 'center',
        flexDirection: 'row',
        justifyContent: 'center',
        fontWeight: tokens.weight.semibold
    },
    actions: {
        flexDirection: 'row',
        gap: tokens.spacing.sm
    }
})
