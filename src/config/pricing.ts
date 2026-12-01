// Prices in Moldovan Lei; change here without touching components.
export const PLANS = [
  { id: "first", price: 149, highlighted: false },
  { id: "classic", price: 249, highlighted: true },
  { id: "premium", price: 399, highlighted: false },
] as const;
export const FIRST_OFFER = { price: 189, originalPrice: 249, show: false } as const;
export const CURRENCY = "MDL";
export const formatPrice = (amount: number) => `${amount} ${CURRENCY}`;
