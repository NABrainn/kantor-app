import { CurrencyCode } from "@/data/enums/currency-code";
import { currencyMap } from "./currency-map";

export const formatAmount = (amount: number, code: CurrencyCode) => `${amount.toFixed(2).toString().replace('.', ',')} ${currencyMap.get(code ?? 'PLN')}`
