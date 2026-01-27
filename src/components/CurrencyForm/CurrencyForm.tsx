import { useConversion } from "../../hooks/useConversion";
import { useCurrencies } from "../../hooks/useCurrencies";
import { CurrencySelect } from "../CurrencySelect/CurrencySelect";
import { CurrencyInput } from "../CurrencyInput/CurrencyInput";
import { ConversionResult } from "../ConversionResult/ConversionResult";
import { ConversionHistory } from "../ConversionHistory/ConversionHistory";
import { Alert, Box, Button, Stack } from "@mui/material";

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
    history,
    handleConvert,
  } = useConversion({ currencyFrom, currencyTo });

  return (
    <>
      <form onSubmit={handleConvert}>
        <Stack spacing={2}>
          <Box
            sx={{
              display: "grid",
              gridTemplateColumns: { xs: "1fr", sm: "repeat(3, 1fr)" },
              gap: 2,
            }}
          >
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
          </Box>
          {formError && <Alert severity="error">{formError}</Alert>}
          {currenciesError && <Alert severity="error">{currenciesError}</Alert>}
          {conversionError && <Alert severity="error">{conversionError}</Alert>}
          <Stack
            direction={{ xs: "column", sm: "row" }}
            spacing={1.5}
            justifyContent="center"
          >
            <Button
              type="submit"
              variant="contained"
              disabled={isDisabled || isLoadingCurrencies}
            >
              {isConverting ? "Converting..." : "Convert"}
            </Button>
            {currenciesError && (
              <Button type="button" variant="outlined" onClick={retryCurrencies}>
                Retry
              </Button>
            )}
          </Stack>
          {isLoadingCurrencies && <Alert severity="info">Loading currencies...</Alert>}
        </Stack>
      </form>
      {result && <ConversionResult result={result} />}
      {history.length > 0 && <ConversionHistory history={history} />}
    </>
  );
};
