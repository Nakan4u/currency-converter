import { useEffect, useState } from "react";
import "./App.css";
import { convertCurrency, getCurrenciesList } from "./currency.service";
import type { CurrencyEntity } from "./types";
import { CurrencySelect } from "./components/CurrencySelect/CurrencySelect";
import { CurrencyInput } from "./components/CurrencyInput/CurrencyInput";


function App() {
  const [loading, setLoading] = useState(true);
  const [currenciesList, setCurrenciesList] = useState<CurrencyEntity[]>([]);
  const [currencyFrom, setCurrencyFrom] = useState<string | null>(null);
  const [currencyTo, setCurrencyTo] = useState<string | null>(null);
  const [amount, setAmount] = useState<number>(0);
  const [result, setResult] = useState<number>(0);

  useEffect(() => {
    getCurrenciesList()
      .then(data => {
        setCurrenciesList(data);
      })
      .catch(error => {
        console.error(error);
      })
      .finally(() => {
        setLoading(false)
      });
  }, []);

  const handleConvert = (e: React.FormEvent<HTMLFormElement>) => {
    e?.preventDefault();
    if (!currencyFrom || !currencyTo || amount <= 0) {
      return alert("Form is not valid");
    }
    if (currencyFrom === currencyTo) {
      return alert("The currency from and to cannot be the same");
    }

    setLoading(true);
    convertCurrency(currencyFrom, currencyTo, amount)
      .then(data => {
        setResult(data.value);
      })
      .finally(() => {
        setLoading(false);
      })
      .catch(error => {
        console.error(error);
      });
  };

  const isDisabled = loading || !currencyFrom || !currencyTo || amount <= 0;

  return (
    <>
      <h1>Welcome to the Currency converter App</h1>
      {loading ? "loading..." : ""}
      <form className="form-container" onSubmit={handleConvert}>
        <div className="form-container-inputs">
          <CurrencySelect
            currenciesList={currenciesList}
            label="Currency from:"
            value={currencyFrom}
            onChange={setCurrencyFrom}
          />
          <CurrencySelect
            currenciesList={currenciesList}
            label="Currency to:"
            value={currencyTo}
            onChange={setCurrencyTo}
          />
          <CurrencyInput
            label="Amount:"
            value={amount}
            onChange={setAmount}
          />
        </div>
        <div className="button-container">
          <button type="submit" disabled={isDisabled}>Convert</button>
        </div>
      </form>
      {result > 0 && (
        <h2>Result: {result.toFixed(2)}</h2>
      )}
    </>
  );
}

export default App;
