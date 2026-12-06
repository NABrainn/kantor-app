import { WalletRequest } from "@/data/requests/wallet-request";
import { WalletTopUpRequest } from "@/data/requests/wallet-top-up-request";
import { httpGet, httpPost } from "@/helpers/http";
import { isMock } from "@/helpers/mode";

export const wallet = (request: WalletRequest) => {
    if (isMock) {

    }
    return httpGet('/api/wallet', request)
}

export const topUp = (request: WalletTopUpRequest) => {
    if (isMock) {

    }
    return httpPost('/api/wallet/top-up', request)
}
