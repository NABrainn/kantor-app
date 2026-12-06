import { WalletRequest } from "@/data/requests/wallet-request";
import { WalletTopUpRequest } from "@/data/requests/wallet-top-up-request";
import { httpGet, httpPost } from "@/helpers/http";
import { isMock } from "@/helpers/mode";
import { MockOptions } from "@/data/mock-options";
import { createMockTopUp, createMockWalletResponse } from "../mock/mock-data";
import { mockResponse } from "../mock/mock-response";
import { WalletResponse } from "@/data/responses/wallet-response";
import { TopUpAccountResponse } from "@/data/responses/top-up-account-response";

export const wallet = async (request: WalletRequest, mockOptions?: MockOptions): Promise<WalletResponse> => {
    if (isMock) {
        return mockResponse(createMockWalletResponse, mockOptions);
    }
    return httpGet<WalletRequest, WalletResponse>('/api/wallet', request)
}

export const topUp = async (request: WalletTopUpRequest, mockOptions?: MockOptions): Promise<TopUpAccountResponse> => {
    if (isMock) {
        return mockResponse(() => createMockTopUp(request), mockOptions);
    }
    return httpPost<WalletTopUpRequest, TopUpAccountResponse>('/api/wallet/top-up', request)
}
