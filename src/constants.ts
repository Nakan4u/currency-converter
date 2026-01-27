export const BASE_API_URL = "https://api.currencybeacon.com/v1";

const API_KEY = import.meta.env.VITE_CURRENCY_API_KEY as string | undefined;

export const getApiKey = () => {
  if (!API_KEY) {
    throw new Error("Missing VITE_CURRENCY_API_KEY environment variable.");
  }
  return API_KEY;
};