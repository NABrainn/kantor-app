import { CurrencyCode } from "@/data/enums/currency-code";

export const currencyMap = new Map<CurrencyCode, string>([
    ['PLN', 'zł'],
    ['EUR', 'eur'],
    ['USD', 'usd'],
    ['GBP', 'gbp'],
    ['CHF', 'chf']
])
