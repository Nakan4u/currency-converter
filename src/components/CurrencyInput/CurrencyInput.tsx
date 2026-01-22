interface CurrencyInputProps {
    label: string;
    value: number;
    onChange: (value: number) => void;
}

export const CurrencyInput = ({ label, value, onChange }: CurrencyInputProps) => {
    return (
        <label>
            {label}<br />
            <input type="number" value={value} onChange={(e) => onChange(Number(e.target.value))} />
        </label>
    )
}