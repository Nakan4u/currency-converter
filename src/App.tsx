import "./App.css";
import { CurrencyForm } from "./components/CurrencyForm/CurrencyForm";


function App() {
  return (
    <>
      <h1>Welcome to the Currency Converter App</h1>
      <p className="subtitle">Live rates powered by CurrencyBeacon.</p>
      <CurrencyForm />
    </>
  );
}

export default App;
