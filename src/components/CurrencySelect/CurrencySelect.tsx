import { useMemo } from "react";
import type { CurrencyEntity } from "../../types";
import { MenuItem, TextField } from "@mui/material";

interface CurrencySelectProps {
  currenciesList: CurrencyEntity[];
  label: string;
  value: string;
  onChange: (value: string) => void;
  disabled?: boolean;
}

export const CurrencySelect = ({ currenciesList, label, value, onChange, disabled }: CurrencySelectProps) => {
  const options = useMemo(() => {
    return currenciesList.map((currency) => (
      <MenuItem key={currency.id} value={currency.short_code}>
        {currency.name}
      </MenuItem>
    ));
  }, [currenciesList]);

  return (
    <TextField
      select
      label={label}
      value={value}
      onChange={(event) => onChange(event.target.value)}
      disabled={disabled}
      size="small"
      fullWidth
    >
      <MenuItem value="">Select...</MenuItem>
      {options}
    </TextField>
  );
};