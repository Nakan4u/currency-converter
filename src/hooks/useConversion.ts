import { useEffect, useMemo, useState, type FormEvent } from "react";
import { convertCurrency } from "../currency.service";

interface UseConversionOptions {
  currencyFrom: string;
  currencyTo: string;
}

export const useConversion = ({ currencyFrom, currencyTo }: UseConversionOptions) => {
  const [isConverting, setIsConverting] = useState(false);
  const [amount, setAmount] = useState("");
  const [result, setResult] = useState<Awaited<ReturnType<typeof convertCurrency>> | null>(null);
  const [conversionError, setConversionError] = useState<string | null>(null);
  const [formError, setFormError] = useState<string | null>(null);
  const [showValidation, setShowValidation] = useState(false);

  const parsedAmount = useMemo(() => Number(amount), [amount]);
  const isValidAmount = amount.trim() !== "" && !Number.isNaN(parsedAmount) && parsedAmount > 0;
  const hasCurrencySelection = currencyFrom !== "" && currencyTo !== "";
  const isSameCurrency = currencyFrom !== "" && currencyFrom === currencyTo;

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

  const isDisabled = isConverting || !hasCurrencySelection || isSameCurrency || !isValidAmount;

  const handleConvert = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setShowValidation(true);
    setFormError(null);
    setConversionError(null);

    if (validationError) {
      setFormError(validationError);
      return;
    }

    setIsConverting(true);
    convertCurrency(currencyFrom, currencyTo, parsedAmount)
      .then((data) => {
        setResult(data);
      })
      .catch(() => {
        setConversionError("Unable to convert at the moment. Please try again.");
      })
      .finally(() => {
        setIsConverting(false);
      });
  };

  return {
    amount,
    setAmount,
    amountError,
    formError,
    conversionError,
    isConverting,
    isDisabled,
    result,
    handleConvert,
  };
};
