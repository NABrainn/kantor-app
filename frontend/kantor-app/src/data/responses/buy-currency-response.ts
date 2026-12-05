import { Tagged } from "@/helpers/tagged";
import { OperationResult } from "./shared/operation-result";

export type BuyCurrencyResponse = Tagged<"buy-currency-response"> & OperationResult;
