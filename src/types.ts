export type CurrencyEntity = {
    id: number;
    name: string;
    short_code: string;
}

export type CurrencyConvertResponse = {
    from: string;
    to: string;
    amount: number;
    value: number;
    timestamp: Date;
    date: string;
}