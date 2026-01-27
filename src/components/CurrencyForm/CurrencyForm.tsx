import { useConversion } from "../../hooks/useConversion";
import { useCurrencies } from "../../hooks/useCurrencies";
import { CurrencySelect } from "../CurrencySelect/CurrencySelect";
import { CurrencyInput } from "../CurrencyInput/CurrencyInput";
import { Button } from "../ui/Button";
import { Alert } from "../ui/Alert";
import { ConversionResult } from "../ConversionResult/ConversionResult";

export const CurrencyForm = () => {
  const {
    currenciesList,
    currencyFrom,
    currencyTo,
    setCurrencyFrom,
    setCurrencyTo,
    isLoadingCurrencies,
    currenciesError,
    retryCurrencies,
  } = useCurrencies();

  const {
    amount,
    setAmount,
    amountError,
    formError,
    conversionError,
    isConverting,
    isDisabled,
    result,
    handleConvert,
  } = useConversion({ currencyFrom, currencyTo });

  return (
    <>
      <form className="form-container" onSubmit={handleConvert}>
        <div className="form-container-inputs">
          <CurrencySelect
            currenciesList={currenciesList}
            label="Currency from"
            value={currencyFrom}
            onChange={setCurrencyFrom}
            disabled={isLoadingCurrencies}
          />
          <CurrencySelect
            currenciesList={currenciesList}
            label="Currency to"
            value={currencyTo}
            onChange={setCurrencyTo}
            disabled={isLoadingCurrencies}
          />
          <CurrencyInput
            label="Amount"
            value={amount}
            onChange={setAmount}
            error={amountError}
            disabled={isLoadingCurrencies}
          />
        </div>
        {formError && <Alert variant="error">{formError}</Alert>}
        {currenciesError && <Alert variant="error">{currenciesError}</Alert>}
        {conversionError && <Alert variant="error">{conversionError}</Alert>}
        <div className="button-container">
          <Button type="submit" disabled={isDisabled || isLoadingCurrencies}>
            {isConverting ? "Converting..." : "Convert"}
          </Button>
          {currenciesError && (
            <Button type="button" className="button-secondary" onClick={retryCurrencies}>
              Retry
            </Button>
          )}
        </div>
        {isLoadingCurrencies && <Alert>Loading currencies...</Alert>}
      </form>
      {result && <ConversionResult result={result} />}
    </>
  );
};
