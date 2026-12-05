import { Tagged } from "@/helpers/tagged";
import { Transaction } from "./shared/transaction";

export type TransactionHistoryResponse = Tagged<"transaction-history-response"> &
  Transaction[];
