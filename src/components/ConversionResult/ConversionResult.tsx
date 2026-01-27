import type { CurrencyConvertResponse } from "../../types";

interface ConversionResultProps {
  result: CurrencyConvertResponse;
}

export const ConversionResult = ({ result }: ConversionResultProps) => {
  return (
    <div className="result-card">
      <h2>Result</h2>
      <div className="result-grid">
        <div className="result-field">
          <span className="result-label">From</span>
          <span className="result-value">
            {result.amount.toFixed(2)} {result.from}
          </span>
        </div>
        <div className="result-field">
          <span className="result-label">To</span>
          <span className="result-value">
            {result.value.toFixed(2)} {result.to}
          </span>
        </div>
        <div className="result-field">
          <span className="result-label">Rate</span>
          <span className="result-value">
            1 {result.from} = {(result.value / result.amount).toFixed(4)} {result.to}
          </span>
        </div>
      </div>
      <div className="result-meta">Last updated: {result.date}</div>
    </div>
  );
};
