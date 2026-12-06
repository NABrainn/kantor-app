import { Tagged } from "@/helpers/tagged";
import { OperationResult } from "./shared/operation-result";

export type BuyResponse = Tagged<"buy-currency-response"> & OperationResult;
