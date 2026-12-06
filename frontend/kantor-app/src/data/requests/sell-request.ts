import { Tagged } from "@/helpers/tagged";
import { ExchangeRequest } from "./shared/exchange-request";

export type SellRequest = Tagged<"sell-request"> & ExchangeRequest
