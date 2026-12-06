import { Stack } from "expo-router";
import { NativeTabs } from "expo-router/native-tabs"
import {QueryClient, QueryClientProvider} from '@tanstack/react-query'
import { EnvironmentContext } from "@/contexts/EnvironmentContext";

export default function RootLayout() {
    const queryClient = new QueryClient()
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
            </EnvironmentContext>
        </QueryClientProvider>
    )
}
