import { useCallback, useEffect, useMemo, useState, type FormEvent } from "react";
import { convertCurrency } from "../currency.service";
import type { ConversionHistoryItem } from "../types";

interface UseConversionOptions {
  currencyFrom: string;
  currencyTo: string;
}

export const useConversion = ({ currencyFrom, currencyTo }: UseConversionOptions) => {
  const [isConverting, setIsConverting] = useState(false);
  const [amount, setAmount] = useState("");
  const [result, setResult] = useState<Awaited<ReturnType<typeof convertCurrency>> | null>(null);
  const [history, setHistory] = useState<ConversionHistoryItem[]>([]);
  const [conversionError, setConversionError] = useState<string | null>(null);
  const [formError, setFormError] = useState<string | null>(null);
  const [showValidation, setShowValidation] = useState(false);
  const [lastSuccessfulKey, setLastSuccessfulKey] = useState<string | null>(null);

  const parsedAmount = useMemo(() => Number(amount), [amount]);
  const isValidAmount = amount.trim() !== "" && !Number.isNaN(parsedAmount) && parsedAmount > 0;
  const hasCurrencySelection = currencyFrom !== "" && currencyTo !== "";
  const isSameCurrency = currencyFrom !== "" && currencyFrom === currencyTo;
  const currentConversionKey = useMemo(() => {
    if (!hasCurrencySelection || isSameCurrency || !isValidAmount) {
      return null;
    }

    return `${currencyFrom}-${currencyTo}-${parsedAmount}`;
  }, [currencyFrom, currencyTo, hasCurrencySelection, isSameCurrency, isValidAmount, parsedAmount]);
  const isSameAsLast = lastSuccessfulKey !== null && lastSuccessfulKey === currentConversionKey;

  const validationError = useMemo(() => {
    if (!hasCurrencySelection) {
      return "Select both currencies to continue.";
    }
    if (isSameCurrency) {
      return "Select two different currencies.";
    }
    if (!isValidAmount) {
      return "Enter a valid amount greater than zero.";
    }
    return null;
  }, [hasCurrencySelection, isSameCurrency, isValidAmount]);

  useEffect(() => {
    setResult(null);
    setFormError(null);
    setConversionError(null);
  }, [currencyFrom, currencyTo, amount]);

  const amountError = showValidation && !isValidAmount ? "Enter a valid amount greater than zero." : undefined;

  const isDisabled = isConverting || !hasCurrencySelection || isSameCurrency || !isValidAmount || isSameAsLast;

  const handleConvert = useCallback((e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setShowValidation(true);
    setFormError(null);
    setConversionError(null);

    if (validationError) {
      setFormError(validationError);
      return;
    }

    if (isSameAsLast) {
      return;
    }

    setIsConverting(true);
    convertCurrency(currencyFrom, currencyTo, parsedAmount)
      .then((data) => {
        setResult(data);
        setLastSuccessfulKey(currentConversionKey);
        setHistory((prev) => {
          const entry: ConversionHistoryItem = {
            ...data,
            id: `${data.from}-${data.to}-${data.amount}-${data.timestamp}`,
          };
          return [entry, ...prev].slice(0, 10);
        });
      })
      .catch(() => {
        setConversionError("Unable to convert at the moment. Please try again.");
      })
      .finally(() => {
        setIsConverting(false);
      });
  }, [
    validationError,
    isSameAsLast,
    currencyFrom,
    currencyTo,
    parsedAmount,
    currentConversionKey,
  ]);

  return {
    amount,
    setAmount,
    amountError,
    formError,
    conversionError,
    isConverting,
    isDisabled,
    result,
    history,
    handleConvert,
  };
};
