import { Tagged } from "@/helpers/tagged";
import { OperationResult } from "./shared/operation-result";

export type SellCurrencyResponse = Tagged<"sell-currency-response"> &
  OperationResult;
