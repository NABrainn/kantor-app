import { Tagged } from "@/helpers/tagged";

export type ArchiveTransactionsRequest = Tagged<"archive-transactions-request"> & {
    limit: number
}
