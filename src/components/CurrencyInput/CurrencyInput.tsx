import { type ChangeEvent } from "react";
import { TextField } from "@mui/material";

interface CurrencyInputProps {
  label: string;
  value: string;
  onChange: (value: string) => void;
  error?: string;
  disabled?: boolean;
}

export const CurrencyInput = ({ label, value, onChange, error, disabled }: CurrencyInputProps) => {
  const handleChange = (event: ChangeEvent<HTMLInputElement>) => {
    const nextValue = event.target.value;
    if (nextValue === "" || /^\d*\.?\d*$/.test(nextValue)) {
      onChange(nextValue);
    }
  };

  return (
    <TextField
      label={label}
      value={value}
      onChange={handleChange}
      type="text"
      inputMode="decimal"
      disabled={disabled}
      error={Boolean(error)}
      helperText={error || " "}
      size="small"
      fullWidth
      inputProps={{ pattern: "^\\d*\\.?\\d*$" }}
    />
  );
};