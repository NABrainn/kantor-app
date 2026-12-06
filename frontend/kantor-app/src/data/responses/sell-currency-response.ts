import { Tagged } from "@/helpers/tagged";
import { OperationResult } from "./shared/operation-result";

export type SellResponse = Tagged<"sell-currency-response"> & OperationResult;
