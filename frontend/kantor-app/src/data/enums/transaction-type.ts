import { Tagged } from "@/helpers/tagged";

export type TransactionType = Tagged<"TOP_UP"> | Tagged<"BUY"> | Tagged<"SELL">;
