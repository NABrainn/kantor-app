import { ArchiveRatesRequest } from "@/data/requests/archive-rates-request"
import { RatesRequest } from "@/data/requests/rates-request"
import { httpGet } from "@/helpers/http"
import { isMock } from "@/helpers/mode"
import { MockOptions } from "@/data/mock-options"
import { createMockRateHistory, createMockRateTable } from "../mock/mock-data"
import { mockResponse } from "../mock/mock-response"
import { RateTableResponse } from "@/data/responses/rate-table-response"
import { HistoricalRatesResponse } from "@/data/responses/historical-rates-response"

export const current = async (request: RatesRequest, mockOptions?: MockOptions): Promise<RateTableResponse> => {
    if (isMock) {
        return mockResponse(createMockRateTable, mockOptions);
    }
    return httpGet<RatesRequest, RateTableResponse>('/api/rates')
}

export const rateHistory = async (request: ArchiveRatesRequest, mockOptions?: MockOptions): Promise<HistoricalRatesResponse> => {
    if (isMock) {
        return mockResponse(() => createMockRateHistory(request), mockOptions);
    }
    return httpGet<ArchiveRatesRequest, HistoricalRatesResponse>(`/api/rates/${request.code}/from=${request.from}&to=${request.to}`)
}
