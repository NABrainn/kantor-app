import { ArchiveTransactionsRequest } from "@/data/requests/archive-transactions-request";
import { httpGet } from "@/helpers/http";

export const transactionHistory = (request: ArchiveTransactionsRequest) => {
    return httpGet(`/api/transactions?limit=${request.limit}`)
}
