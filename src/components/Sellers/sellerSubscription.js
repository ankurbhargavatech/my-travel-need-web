export const SELLER_SUBSCRIPTION_DETAILS_API_URL =
  "https://044arcc5f6.execute-api.ap-south-1.amazonaws.com/Devtest/api/Subcriptions";
export const SELLER_SUBSCRIPTION_KEY = "wheels-deal-seller-subscription";
export const SELLER_SUBSCRIPTION_MONTHLY_PRICE = 19;
export const SELLER_SUBSCRIPTION_CURRENCY = "USD";

export const SELLER_SUBSCRIPTION_TYPES = [
  { value: "individual", label: "Individual seller" },
  { value: "dealership", label: "Dealership" },
];

export const SELLER_SUBSCRIPTION_DURATIONS = [1, 3, 6, 12];

export const getSellerSubscriptionStorageKey = (sellerId) =>
  `${SELLER_SUBSCRIPTION_KEY}:${sellerId}`;

export const isSellerSubscriptionActive = (subscription) =>
  Boolean(
    subscription &&
      Number.isFinite(Date.parse(subscription.expiresAt)) &&
      Date.parse(subscription.expiresAt) > Date.now(),
  );

export const getSubscriptionExpiry = (purchasedAt, durationMonths) => {
  const expiry = new Date(purchasedAt);
  const originalDay = expiry.getDate();
  expiry.setMonth(expiry.getMonth() + durationMonths);

  if (expiry.getDate() < originalDay) {
    expiry.setDate(0);
  }

  return expiry.toISOString();
};
