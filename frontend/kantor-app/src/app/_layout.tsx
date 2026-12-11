import { Stack } from "expo-router";
import { NativeTabs } from "expo-router/native-tabs"
import {MutationCache, QueryCache, QueryClient, QueryClientProvider} from '@tanstack/react-query'
import { EnvironmentContext } from "@/contexts/EnvironmentContext";
import ToastContext from "@/components/Toast";
import Toast from "@/components/Toast";

export default function RootLayout() {
    const queryClient = new QueryClient({
        queryCache: new QueryCache({
            onSuccess: (data, query) => {
                console.log('[Query Success]', query.queryKey, data);
            },
            onError: (error, query) => {
                console.error('[Query Error]', query.queryKey, error);
            },
            onSettled: (data, error, query) => {
                console.log('[Query Settled]', query.queryKey, { hasData: data !== undefined, error });
            },
            }),
            mutationCache: new MutationCache({
            onMutate: (variables, mutation) => {
                console.log('[Mutation Start]', mutation.options.mutationKey, variables);
            },
            onSuccess: (data, variables, _context, mutation) => {
                console.log('[Mutation Success]', mutation.options.mutationKey, data);
            },
            onError: (error, variables, _context, mutation) => {
                console.error('[Mutation Error]', mutation.options.mutationKey, error);
            },
            onSettled: (_data, error, variables, _context, mutation) => {
                console.log('[Mutation Settled]', mutation.options.mutationKey, error);
            },
        }),
    })
    return (
        <QueryClientProvider client={queryClient}>
            <EnvironmentContext value="mock">
                <NativeTabs>
                    <NativeTabs.Trigger name="index">
                        <NativeTabs.Trigger.Label>Portfel</NativeTabs.Trigger.Label>
                        <NativeTabs.Trigger.Icon
                            sf={{ default: 'wallet.pass', selected: 'wallet.pass.fill' }}
                            md="account_balance_wallet"
                        />
                    </NativeTabs.Trigger>

                    <NativeTabs.Trigger name="history">
                        <NativeTabs.Trigger.Label>Historia</NativeTabs.Trigger.Label>
                        <NativeTabs.Trigger.Icon
                            sf="clock.arrow.circlepath"
                            md="history"
                        />
                    </NativeTabs.Trigger>

                    <NativeTabs.Trigger name="settings">
                        <NativeTabs.Trigger.Label>Ustawienia</NativeTabs.Trigger.Label>
                        <NativeTabs.Trigger.Icon
                            sf={{ default: 'gearshape', selected: 'gearshape.fill' }}
                            md="settings"
                        />
                    </NativeTabs.Trigger>
                </NativeTabs>
                <Toast/>
            </EnvironmentContext>
        </QueryClientProvider>
    )
}
