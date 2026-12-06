import { ArchiveRatesRequest } from "@/data/requests/archive-rates-request"
import { RatesRequest } from "@/data/requests/rates-request"
import { httpGet } from "@/helpers/http"
import { isMock } from "@/helpers/mode"

export const current = async (request: RatesRequest) => {
    if (isMock) {

    }
    return httpGet('/api/rates')
}

export const rateHistory = async (request: ArchiveRatesRequest) => {
    if (isMock) {

    }
    return httpGet(`/api/rates/${request.code}/from=${request.from}&to=${request.to}`)
}
