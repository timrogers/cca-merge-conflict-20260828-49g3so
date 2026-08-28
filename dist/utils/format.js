export function formatCurrency(amount, currency = "GBP") {
    return new Intl.NumberFormat("en-GB", {
        style: "currency",
        currency,
    }).format(amount / 100);
}
