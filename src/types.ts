export type CurrencyEntity = {
  id: number;
  name: string;
  short_code: string;
};

export type ApiResponse<T> = {
  response: T;
  message?: string;
  error?: string;
};

export type CurrencyConvertResponse = {
  from: string;
  to: string;
  amount: number;
  value: number;
  timestamp: number;
  date: string;
};

export type ConversionHistoryItem = CurrencyConvertResponse & { id: string };