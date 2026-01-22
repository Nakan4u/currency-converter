import { BASE_API_URL } from "./constants";
import type { CurrencyConvertResponse, CurrencyEntity } from "./types";

export const getCurrenciesList = (): Promise<CurrencyEntity[]> => {
    return fetch(`${BASE_API_URL}/currencies?api_key=${import.meta.env.VITE_CURRENCY_API_KEY}`)
        .then(response => response.json())
        .then(data => data.response.map((currency: any) => ({
            id: currency.id,
            name: currency.name,
            short_code: currency.short_code,
        } as CurrencyEntity)))
};

export const convertCurrency = (from: string, to: string, amount: number): Promise<CurrencyConvertResponse> => {
    return fetch(`${BASE_API_URL}/convert?api_key=${import.meta.env.VITE_CURRENCY_API_KEY}&from=${from}&to=${to}&amount=${amount}`)
        .then(response => response.json())
        .then(data => data.response)
};