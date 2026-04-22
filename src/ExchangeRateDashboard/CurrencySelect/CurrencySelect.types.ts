import type { CurencyTypesType } from "../ExchangeRateDashboard.types";

export type CurrencySelectProps = {
    id?: string;
    name: string;
    value: string | undefined;
    options: CurencyTypesType[];
    onChange: (value: string) => void;
    className?: string;
};