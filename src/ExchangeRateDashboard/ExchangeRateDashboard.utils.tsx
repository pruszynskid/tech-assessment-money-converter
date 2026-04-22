export async function convert(base: string, quote: string, amount: number): Promise<string> {
    const r = await fetch(`https://api.frankfurter.dev/v2/rate/${base}/${quote}`);
    const d = await r.json();
    return (amount * d.rate).toFixed(2);
}
