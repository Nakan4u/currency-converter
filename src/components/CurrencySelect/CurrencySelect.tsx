import { useId, useMemo } from "react";
import type { CurrencyEntity } from "../../types";
import { Field } from "../ui/Field";
import { Select } from "../ui/Select";

interface CurrencySelectProps {
  currenciesList: CurrencyEntity[];
  label: string;
  value: string;
  onChange: (value: string) => void;
  disabled?: boolean;
}

export const CurrencySelect = ({ currenciesList, label, value, onChange, disabled }: CurrencySelectProps) => {
  const selectId = useId();

  const options = useMemo(() => {
    return currenciesList.map((currency) => (
      <option key={currency.id} value={currency.short_code}>
        {currency.name}
      </option>
    ));
  }, [currenciesList]);

  return (
    <Field label={label} htmlFor={selectId}>
      <Select
        id={selectId}
        value={value}
        onChange={(e) => onChange(e.target.value)}
        disabled={disabled}
      >
        <option value="">Select...</option>
        {options}
      </Select>
    </Field>
  );
};