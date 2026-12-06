import { BuyRequest } from "@/data/requests/buy-request";
import { QuoteRequest } from "@/data/requests/quote-request";
import { SellRequest } from "@/data/requests/sell-request";
import { BuyResponse } from "@/data/responses/buy-currency-response";
import { ExchangeQuoteResponse } from "@/data/responses/exchange-quote-response";
import { SellResponse } from "@/data/responses/sell-currency-response";
import { httpPost } from "@/helpers/http";
import { isMock } from "@/helpers/mode";
import { MockOptions } from "@/data/mock-options";
import { createMockBuy, createMockSell, createMockQuote } from "../mock/mock-data";
import { mockResponse } from "../mock/mock-response";

export const quote = async (request: QuoteRequest, mockOptions?: MockOptions): Promise<ExchangeQuoteResponse> => {
    if (isMock) {
        return mockResponse(() => createMockQuote(request), mockOptions);
    }
    return httpPost<QuoteRequest, ExchangeQuoteResponse>('/api/exchange/quote', request)
}

export const buy = async (request: BuyRequest, mockOptions?: MockOptions): Promise<BuyResponse> => {
    if (isMock) {
        return mockResponse(() => createMockBuy(request), mockOptions);
    }
    return httpPost<BuyRequest, BuyResponse>('/api/exchange/buy', request)
}

export const sell = async (request: SellRequest, mockOptions?: MockOptions): Promise<SellResponse> => {
    if (isMock) {
        return mockResponse(() => createMockSell(request), mockOptions);
    }
    return httpPost<SellRequest, SellResponse>('/api/exchange/buy', request)
}
