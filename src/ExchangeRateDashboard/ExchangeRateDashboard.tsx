import { useEffect, useState } from "react"
import type React from "react"
import { convert } from "./ExchangeRateDashboard.utils"
import type { CurencyTypesType, FormDataType } from "./ExchangeRateDashboard.types";
import { CurrencySelect } from "./CurrencySelect/CurrencySelect";
import styles from "./ExchangeRateDashboard.module.scss";


export const ExchangeRateDashboard = () => {
    const [currencyTypes, setCurrencyTypes] = useState<CurencyTypesType[] | null>(null);
    const [formData, setFormData] = useState<FormDataType>({ from: '', to: '', amount: 0 });
    const [result, setResult] = useState<string | null>(null);

    useEffect(() => {
        fetch('https://api.frankfurter.dev/v2/currencies?scope=all')
            .then(q => q.json())
            .then((data: CurencyTypesType[]) => {
                setCurrencyTypes(data);
                const first = data[0]?.iso_code ?? '';
                setFormData((prev) => ({ ...prev, from: first, to: first }));
            });
    }, [])

    if (!currencyTypes) {
        return null;
    }

    const sameCurrency = formData.from && formData.to && formData.from === formData.to;

    const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
        const { name, value } = e.target;
        setFormData((prev) => ({ ...prev, [name]: name === 'amount' ? Number(value || 0) : value }));
    };

    const handleConvert = () => {
        if (!formData.from || !formData.to || !formData.amount || sameCurrency) return;
        convert(formData.from, formData.to, formData.amount).then(setResult);
    };

    return (
        <div className={styles.converter}>
            <div className={styles.field}>
                <label className={styles.label} htmlFor="currency-types-from">From</label>
                <CurrencySelect id="currency-types-from" name="from" value={formData.from} options={currencyTypes} onChange={handleChange} className={styles.select} />
            </div>
            <div className={styles.field}>
                <label className={styles.label} htmlFor="currency-types-to">To</label>
                <CurrencySelect id="currency-types-to" name="to" value={formData.to} options={currencyTypes} onChange={handleChange} className={styles.select} />
            </div>
            <div className={styles.field}>
                <label className={styles.label} htmlFor="amount">Amount</label>
                <input id="amount" name="amount" className={styles.input} type="number" placeholder="0" onChange={handleChange} />
            </div>
            <button className={styles.button} onClick={handleConvert}>Convert</button>
            {sameCurrency && <p>Select two different currencies to convert.</p>}
            {!sameCurrency && result && <p className={styles.result}>{formData.amount} {formData.from} = {result} {formData.to}</p>}
        </div>
    )
}
