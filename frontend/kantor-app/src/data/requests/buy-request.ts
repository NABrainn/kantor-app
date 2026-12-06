import { Tagged } from "@/helpers/tagged";
import { ExchangeRequest } from "./shared/exchange-request";

export type BuyRequest = Tagged<"buy-request"> & ExchangeRequest
