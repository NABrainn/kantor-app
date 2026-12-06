import { ArchiveRatesRequest } from "@/data/requests/archive-rates-request"
import { RatesRequest } from "@/data/requests/rates-request"
import { httpGet } from "@/helpers/http"

export const current = async (request: RatesRequest) => {
    return httpGet('/api/rates')
}

export const rateHistory = async (request: ArchiveRatesRequest) => {
    return httpGet(`/api/rates/${request.code}/from=${request.from}&to=${request.to}`)
}
