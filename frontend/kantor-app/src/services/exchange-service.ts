import { BuyRequest } from "@/data/requests/buy-request";
import { QuoteRequest } from "@/data/requests/quote-request";
import { SellRequest } from "@/data/requests/sell-request";
import { BuyResponse } from "@/data/responses/buy-currency-response";
import { ExchangeQuoteResponse } from "@/data/responses/exchange-quote-response";
import { SellResponse } from "@/data/responses/sell-currency-response";
import { httpPost } from "@/helpers/http";

export const quote = (request: QuoteRequest) => {
    return httpPost<QuoteRequest, ExchangeQuoteResponse>('/api/exchange/quote', request)
}

export const buy = (request: BuyRequest) => {
    return httpPost<BuyRequest, BuyResponse>('/api/exchange/buy', request)
}

export const sell = (request: SellRequest) => {
    return httpPost<SellRequest, SellResponse>('/api/exchange/buy', request)
}
