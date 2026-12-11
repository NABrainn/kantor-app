import Wallet from "@/components/Wallet";
import { SafeAreaView } from "react-native-safe-area-context";
import { QueryObserverResult, useMutation, useQuery } from "@tanstack/react-query";
import { topUp, wallet } from "@/services/wallet-service";
import { FlatList, ScrollView, StyleSheet, Text, View } from "react-native";
import Switch from "@/components/Switch";
import Match from "@/components/Match";
import { tokens } from "@/helpers/tokens";
import Show from "@/components/Show";
import { filled } from "@/helpers/filled";
import { buy, sell } from "@/services/exchange-service";
import {createStore, useSelector} from "@tanstack/react-store"
import Modal from "@/components/Modal";
import Title from "@/components/Title";
import TextField from "@/components/TextField";
import Button from "@/components/Button";
import { stringToNumber } from "@/helpers/string-to-number";
import { Balance, Wallet as WalletType } from "@/data/responses/shared/wallet";
import { openToast } from "@/components/Toast";
import RateTable from "@/components/RateTable";
import { current } from "@/services/rates-service";

type MutateAction = 'top-up' | 'buy' | 'sell' | undefined
type ModalStore = {
    action: MutateAction,
    isVisible: boolean,
    balance?: Balance,
    sourceInputValue: string | undefined,
}
const modalStore = createStore<ModalStore>({
    action: undefined,
    isVisible: false,
    balance: undefined,
    sourceInputValue: undefined,
})
const resetModalState = () => {
    modalStore.setState(() => ({
        action: undefined,
        isVisible: false,
        modalBalance: undefined,
        sourceInputValue: undefined,
    }))
}
type ActionModalProps = {
    refetch: () => Promise<QueryObserverResult<WalletType, Error>>
}
function ActionModal({ refetch }: ActionModalProps) {
    const modalAction = useSelector(modalStore, (state) => state.action)
    const isModalVisible = useSelector(modalStore, (state) => state.isVisible)
    const modalBalance = useSelector(modalStore, (state) => state.balance)
    const sourceInputValue = useSelector(modalStore, (state) => state.sourceInputValue)

    const {
        isSuccess: isTopUpSuccess,
        isPending: isTopUpPending,
        error: topUpError,
        mutate: mutateTopUp,
    } = useMutation({
        mutationKey: ['top-up-key'],
        mutationFn: async () => topUp({
            amount: stringToNumber(sourceInputValue)
        }),
        onSuccess: async () => {
            resetModalState()
            openToast('info', 'Zasilone!')
            await refetch()
        },
        onError: (err) => {
            openToast('info', 'Nie udało się zasilić!')
        }
    })
    const {
        isSuccess: isBuySuccess,
        isPending: isBuyPending,
        error: buyError,
        mutate: mutateBuy,
    } = useMutation({
        mutationKey: ['buy-key'],
        mutationFn: async () => buy({
            currency: modalBalance?.currency,
            amount: stringToNumber(sourceInputValue)
        }),
        onSuccess: async () => {
            resetModalState()
            openToast('info', 'Kupione!')
            await refetch()
        },
        onError: (err) => {
            openToast('info', 'Nie udało się kupić!')
        }
    })

    const {
        isSuccess: isSellSuccess,
        isPending: isSellPending,
        error: sellError,
        mutate: mutateSell,
    } = useMutation({
        mutationKey: ['sell-key'],
        mutationFn: async () => sell({
            currency: modalBalance?.currency,
            amount: stringToNumber(sourceInputValue)
        }),
        onSuccess: async () => {
            resetModalState()
            openToast('info', 'Sprzedane!')
            await refetch()
        },
        onError: (err) => {
            openToast('info', 'Nie udało się sprzedać!')
        }
    })

    return (
        <Modal
            isVisible={isModalVisible}
            requestClose={resetModalState}
        >
            <Switch>
                <Match when={modalAction === 'top-up'}>
                    <View style={[styles.modal]}>
                        <Title text="Zasil saldo" />
                        <TextField
                            keyboardType="numeric"
                            label="Ile przelać?"
                            value={sourceInputValue}
                            placeholder="Kwota"
                            onChange={
                                (text) => modalStore.setState((prev) => ({
                                    ...prev,
                                    sourceInputValue: text
                                }))
                            }
                        />
                        <Button
                            title="Prześlij"
                            disabled={!sourceInputValue?.length || isBuyPending || isSellPending || isTopUpPending}
                            onPress={
                                modalAction === 'buy'
                                    ? mutateBuy
                                    : modalAction === 'sell'
                                        ? mutateSell
                                        : mutateTopUp
                            }
                        />
                    </View>
                </Match>
                <Match when={modalAction === 'buy'}>
                    <View style={[styles.modal]}>
                        <Title text={`Kup ${modalBalance?.currency}`} />
                        <TextField
                            keyboardType="numeric"
                            label="Ile kupić?"
                            value={sourceInputValue}
                            placeholder="Kwota"
                            onChange={
                                (text) => modalStore.setState((prev) => ({
                                    ...prev,
                                    sourceInputValue: text
                                }))
                            }
                        />
                        <Button
                            title="Prześlij"
                            disabled={!sourceInputValue?.length || isBuyPending || isSellPending || isTopUpPending}
                            onPress={
                                modalAction === 'buy'
                                    ? mutateBuy
                                    : modalAction === 'sell'
                                        ? mutateSell
                                        : mutateTopUp
                            }
                        />
                    </View>
                </Match>
                <Match when={modalAction === 'sell'}>
                    <View style={[styles.modal]}>
                        <Title text={`Sprzedaj ${modalBalance?.currency}`} />
                        <TextField
                            keyboardType="numeric"
                            label="Ile sprzedać?"
                            value={sourceInputValue}
                            placeholder="Kwota"
                            onChange={
                                (text) => modalStore.setState((prev) => ({
                                    ...prev,
                                    sourceInputValue: text
                                }))
                            }
                        />
                        <Button
                            title="Prześlij"
                            disabled={!sourceInputValue?.length || isBuyPending || isSellPending || isTopUpPending}
                            onPress={
                                modalAction === 'buy'
                                    ? mutateBuy
                                    : modalAction === 'sell'
                                        ? mutateSell
                                        : mutateTopUp
                            }
                        />
                    </View>
                </Match>
            </Switch>
        </Modal>
    )
}

export default function Index() {
    const {
        data: walletData,
        isLoading: isWalletLoading,
        error: walletError,
        refetch: walletRefetch
    } = useQuery({
        queryKey: ['wallet-query-key'],
        queryFn: async () => wallet({}),
    })

    const {
        data: ratesData,
        isLoading: isRatesLoading,
        error: ratesError,
        refetch: ratesRefetch
    } = useQuery({
        queryKey: ['rates-query-key'],
        queryFn: async () => current({}),
    })

    const mainBalance = walletData?.balances.filter((balance) => balance.currency === 'PLN').at(0)
    const secondaryBalances = walletData?.balances.filter((balance) => balance.currency !== 'PLN') ?? []

    const openModal = (action: MutateAction, balance?: Balance) => {
        if (!balance) {
            return
        }
        modalStore.setState(() => ({
            action,
            isVisible: true,
            balance,
            sourceInputValue: '',
        }))
    }

    const WalletsLoading = () => (
        <>
            <Wallet
                title="Wczytuję saldo aktualne..."
                isLoading={true}
                error={null}

            />
            <View style={[styles.walletSeparator]}>
                <Text >Wczytuję twoje kursy...</Text>
            </View>
            <FlatList
                contentContainerStyle={styles.list}
                keyExtractor={(_, index) => String(index)}
                horizontal={true}
                showsHorizontalScrollIndicator={false}
                data={[1, 2, 3]}
                renderItem={() => (
                    <Wallet
                        title="Wczytuję saldo aktualne..."
                        isLoading={true}
                        error={null}
                    />
                )}
            />
        </>
    )

    const WalletsError = () => (
        <>
            <Wallet
                title="Wystąpił błąd podczas wczytywania salda"
                isLoading={false}
                error={walletError}
            />
            <FlatList
                contentContainerStyle={styles.list}
                keyExtractor={(item, index) => item.currency ?? String(index)}
                horizontal={true}
                showsHorizontalScrollIndicator={false}
                data={secondaryBalances ?? []}
                renderItem={() => (
                    <Wallet
                        title="Wystąpił błąd podczas wczytywania salda"
                        isLoading={false}
                        error={walletError}
                    />
                )}
            />
        </>
    )

    const WalletsData = () => (
        <Show
            when={filled(walletData?.balances.length)}
            fallback={() => (
                <View>
                    <Text>
                        Portfel jest pusty
                    </Text>
                </View>
            )}
        >
            <Wallet
                title={'Saldo aktualne'}
                isLoading={false}
                error={walletError}
                balance={mainBalance}
                actions={{
                    kind: 'primary',
                    onTopUp: async () => openModal('top-up', mainBalance)
                }}
            />
            <View style={[styles.walletSeparator]}>
                <Title text="Twoje kursy"/>
            </View>
            <FlatList
                contentContainerStyle={styles.list}
                keyExtractor={(item, index) => item.currency ?? String(index)}
                horizontal={true}
                showsHorizontalScrollIndicator={false}
                data={secondaryBalances ?? []}
                renderItem={(item) => (
                    <Wallet
                        title={item.item.currency}
                        key={item.index}
                        isLoading={false}
                        error={null}
                        balance={item.item}
                        actions={{
                            kind: 'secondary',
                            onBuy: async () => openModal('buy', item.item),
                            onSell: async () => openModal('sell', item.item)
                        }}
                    />
                )}
            />
            <ActionModal
                refetch={() => walletRefetch()}
            />
        </Show>
    )

    const ratesTable = (
        <Show
            when={filled(ratesData?.rates.length)}
            fallback={() => (
                <View>
                    <Text>
                        Tabela jest pusta
                    </Text>
                </View>
            )}
        >
            <RateTable
                data={ratesData?.rates ?? []}
            />
        </Show>
    )

    return (
        <SafeAreaView style={[styles.wrapper]}>
            <ScrollView
                contentContainerStyle={[
                    styles.scrollView
                ]}
            >
                <Switch>
                    <Match when={isWalletLoading}>
                        <WalletsLoading />
                    </Match>
                    <Match when={walletError}>
                        <WalletsError />
                    </Match>
                    <Match when={walletData}>
                        <WalletsData />
                    </Match>
                </Switch>
                {ratesTable}
            </ScrollView>
        </SafeAreaView>
    )
}

const styles = StyleSheet.create({
    wrapper: {
        marginTop: 40,
        paddingHorizontal: tokens.spacing.lg,
        marginHorizontal: 'auto'
    },
    scrollView: {
        flexDirection: 'column',
        justifyContent: 'center',
        alignItems: 'center',
    },
    walletSeparator: {
        width: tokens.width.full,
    },
    list: {
        gap: tokens.spacing.xl,
    },
    modal: {
        gap: tokens.spacing.xxl
    }
})
