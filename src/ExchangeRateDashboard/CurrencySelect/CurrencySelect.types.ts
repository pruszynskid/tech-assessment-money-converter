import type { CurencyTypesType } from "../ExchangeRateDashboard.types";
import type React from "react";

export type CurrencySelectProps = {
    id?: string;
    name: string;
    value: string | undefined;
    options: CurencyTypesType[];
    onChange: (e: React.ChangeEvent<HTMLSelectElement>) => void;
    className?: string;
};