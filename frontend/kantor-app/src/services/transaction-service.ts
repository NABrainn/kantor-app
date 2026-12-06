import { ArchiveTransactionsRequest } from "@/data/requests/archive-transactions-request";
import { httpGet } from "@/helpers/http";
import { isMock } from "@/helpers/mode";

export const transactionHistory = (request: ArchiveTransactionsRequest) => {
    if (isMock) {

    }
    return httpGet(`/api/transactions?limit=${request.limit}`)
}
