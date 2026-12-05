import { Tagged } from "@/helpers/tagged";
import { OperationResult } from "./shared/operation-result";

export type TopUpAccountResponse = Tagged<"top-up-account-response"> &
  OperationResult;
