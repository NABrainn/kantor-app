import { ArchiveTransactionsRequest } from "@/data/requests/archive-transactions-request";
import { httpGet } from "@/helpers/http";
import { isMock } from "@/helpers/mode";
import { MockOptions } from "@/data/mock-options";
import { createMockTransactionHistory } from "../mock/mock-data";
import { mockResponse } from "../mock/mock-response";
import { TransactionHistoryResponse } from "@/data/responses/transaction-history-response";

export const transactionHistory = async (request: ArchiveTransactionsRequest, mockOptions?: MockOptions): Promise<TransactionHistoryResponse> => {
    if (isMock) {
        return mockResponse(() => createMockTransactionHistory(request), mockOptions);
    }
    return httpGet<ArchiveTransactionsRequest, TransactionHistoryResponse>(`/api/transactions?limit=${request.limit}`)
}
