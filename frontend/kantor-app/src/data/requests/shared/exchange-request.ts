import { NbpCurrencyCode } from "@/data/enums/currency-code"

export type ExchangeRequest = {
    currency: NbpCurrencyCode
    amount: number
}
