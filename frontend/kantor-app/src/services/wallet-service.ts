import { WalletRequest } from "@/data/requests/wallet-request";
import { WalletTopUpRequest } from "@/data/requests/wallet-top-up-request";
import { httpGet, httpPost } from "@/helpers/http";

export const wallet = (request: WalletRequest) => {
    return httpGet('/api/wallet', request)
}

export const topUp = (request: WalletTopUpRequest) => {
    return httpPost('/api/wallet/top-up', request)
}
