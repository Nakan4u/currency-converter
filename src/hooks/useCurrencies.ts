import { useCallback, useEffect, useState } from "react";
import { getCurrenciesList } from "../currency.service";
import type { CurrencyEntity } from "../types";

export const useCurrencies = () => {
  const [isLoadingCurrencies, setIsLoadingCurrencies] = useState(true);
  const [currenciesList, setCurrenciesList] = useState<CurrencyEntity[]>([]);
  const [currencyFrom, setCurrencyFrom] = useState("");
  const [currencyTo, setCurrencyTo] = useState("");
  const [currenciesError, setCurrenciesError] = useState<string | null>(null);

  const loadCurrencies = useCallback(() => {
    setIsLoadingCurrencies(true);
    setCurrenciesError(null);
    return getCurrenciesList()
      .then((data) => {
        setCurrenciesList(data);
      })
      .catch(() => {
        setCurrenciesError("Unable to load currencies. Check your API key and try again.");
      })
      .finally(() => {
        setIsLoadingCurrencies(false);
      });
  }, []);

  useEffect(() => {
    loadCurrencies();
  }, [loadCurrencies]);

  return {
    currenciesList,
    currencyFrom,
    currencyTo,
    setCurrencyFrom,
    setCurrencyTo,
    isLoadingCurrencies,
    currenciesError,
    retryCurrencies: loadCurrencies,
  };
};
