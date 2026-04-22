import type { CurrencySelectProps } from "./CurrencySelect.types";



export const CurrencySelect = ({ id, name, value, options, onChange, className }: CurrencySelectProps) => (
    <select id={id} name={name} value={value} onChange={(e) => onChange(e.target.value)} className={className}>
        {options.map((option) => (
            <option key={option.iso_code} value={option.iso_code}>{option.name}</option>
        ))}
    </select>
);
