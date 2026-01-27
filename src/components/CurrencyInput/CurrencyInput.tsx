import { useId, type ChangeEvent } from "react";
import { Field } from "../ui/Field";
import { Input } from "../ui/Input";

interface CurrencyInputProps {
  label: string;
  value: string;
  onChange: (value: string) => void;
  error?: string;
  disabled?: boolean;
}

export const CurrencyInput = ({ label, value, onChange, error, disabled }: CurrencyInputProps) => {
  const inputId = useId();

  const handleChange = (event: ChangeEvent<HTMLInputElement>) => {
    const nextValue = event.target.value;
    if (nextValue === "" || /^\d*\.?\d*$/.test(nextValue)) {
      onChange(nextValue);
    }
  };

  return (
    <Field label={label} htmlFor={inputId} error={error}>
      <Input
        id={inputId}
        type="text"
        inputMode="decimal"
        pattern="^\d*\.?\d*$"
        value={value}
        onChange={handleChange}
        aria-invalid={Boolean(error)}
        disabled={disabled}
      />
    </Field>
  );
};