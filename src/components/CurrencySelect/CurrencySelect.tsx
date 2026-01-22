import { useMemo } from "react";
import type { CurrencyEntity } from "../../types"

interface CurrencySelectProps {
    currenciesList: CurrencyEntity[];
    label: string;
    value: string | null;
    onChange: (value: string | null) => void;
}

export const CurrencySelect = ({ currenciesList, label, value, onChange }: CurrencySelectProps) => {

    const options = useMemo(() => {
        return currenciesList.map((currency) => (
            <option key={currency.id} value={currency.short_code}>{currency.name}</option>
        ))
    }, [currenciesList]);


    return (
        <label>
            {label}<br />
            <select
                value={value ?? ""}
                onChange={(e) => onChange(e.target.value)}
            >
                <option value="">Select a currency</option>
                {options}
            </select>
        </label>
    )
}