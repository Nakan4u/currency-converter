import axios from "axios";
import { BASE_API_URL, getApiKey } from "./constants";
import type { ApiResponse, CurrencyConvertResponse, CurrencyEntity } from "./types";

const apiClient = axios.create({
  baseURL: BASE_API_URL,
  timeout: 10000,
});

const extractResponse = <T,>(data: ApiResponse<T>): T => {
  if (!data || typeof data !== "object" || !("response" in data)) {
    throw new Error("Unexpected API response.");
  }
  if (data.error) {
    throw new Error(data.error);
  }
  return data.response;
};

export const getCurrenciesList = async (): Promise<CurrencyEntity[]> => {
  const { data } = await apiClient.get<ApiResponse<CurrencyEntity[]>>("/currencies", {
    params: { api_key: getApiKey() },
  });
  return extractResponse(data).map((currency) => ({
    id: currency.id,
    name: currency.name,
    short_code: currency.short_code,
  }));
};

export const convertCurrency = async (
  from: string,
  to: string,
  amount: number
): Promise<CurrencyConvertResponse> => {
  const { data } = await apiClient.get<ApiResponse<CurrencyConvertResponse>>("/convert", {
    params: { api_key: getApiKey(), from, to, amount },
  });
  return extractResponse(data);
};