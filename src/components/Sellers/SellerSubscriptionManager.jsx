import { useEffect, useState } from "react";
import { useAuthenticator } from "@aws-amplify/ui-react";
import { useLocation, useNavigate } from "react-router-dom";
import {
  getSellerSubscriptionStorageKey,
  getSubscriptionExpiry,
  isSellerSubscriptionActive,
  SELLER_SUBSCRIPTION_CURRENCY,
  SELLER_SUBSCRIPTION_DURATIONS,
  SELLER_SUBSCRIPTION_MONTHLY_PRICE,
  SELLER_SUBSCRIPTION_TYPES,
} from "./sellerSubscription";

const SellerSubscriptionManager = () => {
  const { user } = useAuthenticator();
  const navigate = useNavigate();
  const location = useLocation();
  const sellerId = user?.username || user?.userId;
  const returnToSeller = location.state?.returnTo || "/sellers";
  const storageKey = sellerId
    ? getSellerSubscriptionStorageKey(sellerId)
    : null;
  const [subscription, setSubscription] = useState(null);
  const [loadedStorageKey, setLoadedStorageKey] = useState(null);
  const [subscriptionType, setSubscriptionType] = useState("individual");
  const [subscriptionDuration, setSubscriptionDuration] = useState(1);
  const [error, setError] = useState("");

  useEffect(() => {
    if (!storageKey) {
      setSubscription(null);
      setLoadedStorageKey(null);
      return;
    }

    try {
      const storedValue = localStorage.getItem(storageKey);
      setSubscription(storedValue ? JSON.parse(storedValue) : null);
      setLoadedStorageKey(storageKey);
    } catch (loadError) {
      console.error("Unable to load the seller subscription.", loadError);
      setError("Subscription details could not be loaded from this browser.");
      setSubscription(null);
      setLoadedStorageKey(storageKey);
    }
  }, [storageKey]);

  const isLoaded = loadedStorageKey === storageKey && Boolean(storageKey);
  const hasActiveSubscription =
    isLoaded && isSellerSubscriptionActive(subscription);
  const totalPrice =
    SELLER_SUBSCRIPTION_MONTHLY_PRICE * Number(subscriptionDuration);
  const selectedType = SELLER_SUBSCRIPTION_TYPES.find(
    (type) => type.value === subscriptionType,
  );

  const buySubscription = (event) => {
    event.preventDefault();
    setError("");

    try {
      if (!storageKey) {
        throw new Error("A signed-in seller account is required.");
      }

      const purchasedAt = new Date();
      const purchasedSubscription = {
        type: subscriptionType,
        durationMonths: Number(subscriptionDuration),
        amount: totalPrice,
        currency: SELLER_SUBSCRIPTION_CURRENCY,
        paymentStatus: "mock_paid",
        purchasedAt: purchasedAt.toISOString(),
        expiresAt: getSubscriptionExpiry(
          purchasedAt,
          Number(subscriptionDuration),
        ),
      };

      localStorage.setItem(storageKey, JSON.stringify(purchasedSubscription));
      setSubscription(purchasedSubscription);
      setLoadedStorageKey(storageKey);
    } catch (purchaseError) {
      console.error("Unable to save the seller subscription.", purchaseError);
      setError(
        "The subscription could not be saved in this browser.",
      );
    }
  };

  return (
    <section
      id="seller-subscription"
      className="mt-14 scroll-mt-28"
      aria-labelledby="seller-subscription-heading"
    >
      <div className="mb-6">
        <p className="font-semibold uppercase tracking-widest text-primary">
          Seller plan
        </p>
        <h2
          id="seller-subscription-heading"
          className="mt-2 text-3xl font-bold text-secondary"
        >
          Seller subscription
        </h2>
        <p className="mt-2 text-gray-600">
          An active subscription is required to publish your car listings.
        </p>
      </div>

      {isLoaded && hasActiveSubscription && (
        <div className="mb-6 rounded-xl border border-green-200 bg-green-50 p-5">
          <p className="font-bold text-green-800">Subscription active</p>
          <p className="mt-1 text-sm text-green-800">
            {SELLER_SUBSCRIPTION_TYPES.find(
              (type) => type.value === subscription.type,
            )?.label || "Seller"}{" "}
            · {subscription.durationMonths}{" "}
            {subscription.durationMonths === 1 ? "month" : "months"} · $
            {Number(subscription.amount).toLocaleString()} · Expires{" "}
            {new Date(subscription.expiresAt).toLocaleDateString()}
          </p>
          <button
            type="button"
            onClick={() => navigate(returnToSeller)}
            className="mt-4 rounded-md border border-green-800 px-4 py-2 text-sm font-semibold text-green-800 transition hover:bg-green-100"
          >
            Return to seller portal
          </button>
        </div>
      )}

      {!isLoaded && (
        <p role="status" className="mb-4 text-sm text-gray-600">
          Loading subscription status...
        </p>
      )}
      {isLoaded && !hasActiveSubscription && (
        <p className="mb-4 rounded-lg bg-amber-50 p-4 text-sm text-amber-800">
          {subscription
            ? "Your seller subscription has expired. Purchase a new plan to list cars."
            : "You do not have an active seller subscription yet."}
        </p>
      )}

      <form
        onSubmit={buySubscription}
        className="rounded-2xl border border-gray-200 bg-white p-6 shadow-sm"
      >
        <h3 className="text-xl font-bold text-secondary">
          {hasActiveSubscription ? "Renew or change your plan" : "Choose a plan"}
        </h3>
        <div className="mt-5 grid gap-4 sm:grid-cols-2">
          <label className="text-sm font-semibold text-gray-700">
            Subscription type
            <select
              value={subscriptionType}
              onChange={(event) => setSubscriptionType(event.target.value)}
              className="mt-1 w-full rounded-md border border-gray-300 bg-white px-3 py-3"
            >
              {SELLER_SUBSCRIPTION_TYPES.map((type) => (
                <option key={type.value} value={type.value}>
                  {type.label}
                </option>
              ))}
            </select>
          </label>
          <label className="text-sm font-semibold text-gray-700">
            Duration
            <select
              value={subscriptionDuration}
              onChange={(event) =>
                setSubscriptionDuration(Number(event.target.value))
              }
              className="mt-1 w-full rounded-md border border-gray-300 bg-white px-3 py-3"
            >
              {SELLER_SUBSCRIPTION_DURATIONS.map((months) => (
                <option key={months} value={months}>
                  {months} {months === 1 ? "month" : "months"}
                </option>
              ))}
            </select>
          </label>
        </div>

        <div className="mt-5 flex flex-wrap items-center justify-between gap-4 rounded-xl bg-gray-50 p-4">
          <p className="text-sm text-gray-700">
            {selectedType?.label} · $
            {SELLER_SUBSCRIPTION_MONTHLY_PRICE} × {subscriptionDuration}{" "}
            {subscriptionDuration === 1 ? "month" : "months"}
          </p>
          <p className="text-2xl font-bold text-secondary">
            ${totalPrice.toLocaleString()}{" "}
            <span className="text-sm font-medium text-gray-500">USD</span>
          </p>
        </div>

        {error && (
          <p role="alert" className="mt-4 text-sm text-red-600">
            {error}
          </p>
        )}
        <p className="mt-4 text-xs text-gray-500">
          Demo checkout only. No real payment is processed.
        </p>
        <button
          type="submit"
          disabled={!isLoaded}
          className="mt-5 rounded-md bg-primary px-6 py-3 font-semibold text-white transition hover:bg-orange-600 disabled:cursor-not-allowed disabled:opacity-60"
        >
          Buy subscription for ${totalPrice.toLocaleString()}
        </button>
      </form>
    </section>
  );
};

export default SellerSubscriptionManager;
