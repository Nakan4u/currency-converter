interface CurrencyInputProps {
    label: string;
    value: number;
    onChange: (value: number) => void;
}

export const CurrencyInput = ({ label, value, onChange }: CurrencyInputProps) => {
    const handleChange = (event: React.ChangeEvent<HTMLInputElement>) => {
        const nextValue = event.target.value;
        if (nextValue === "" || /^\d*\.?\d*$/.test(nextValue)) {
            onChange(nextValue === "" ? 0 : Number(nextValue));
        }
    };

    return (
        <label>
            {label}
            <input type="text" inputMode="decimal" pattern="^\d*\.?\d*$" value={value} onChange={handleChange} />
        </label>
    )
}