import { useEffect, useState } from "react";
import { useAuthenticator } from "@aws-amplify/ui-react";
import { fetchAuthSession } from "aws-amplify/auth";

const SUBSCRIPTION_API_URL =
  "https://044arcc5f6.execute-api.ap-south-1.amazonaws.com/Devtest/api/Subcriptions";

const getSubscriptionRecords = (payload) => {
  const records = payload?.data ?? payload;
  return Array.isArray(records) ? records : records ? [records] : [];
};

const formatValue = (value) => {
  if (value === null || value === undefined || value === "") {
    return "—";
  }

  return typeof value === "object" ? JSON.stringify(value) : String(value);
};

const SubscriptionDetails = () => {
  const { authStatus } = useAuthenticator();
  const [subscriptions, setSubscriptions] = useState([]);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    const controller = new AbortController();

    if (authStatus !== "authenticated") {
      setSubscriptions([]);
      setError("");
      setIsLoading(authStatus === "configuring");
      return () => controller.abort();
    }

    setIsLoading(true);
    setError("");

    const loadSubscriptions = async () => {
      try {
        const session = await fetchAuthSession();
        const accessToken = session.tokens?.accessToken?.toString();

        if (!accessToken) {
          throw new Error("The signed-in session has no access token.");
        }

        const response = await fetch(SUBSCRIPTION_API_URL, {
          headers: {
            Authorization: `Bearer ${accessToken}`,
          },
          signal: controller.signal,
        });

        if (!response.ok) {
          throw new Error(`Request failed (${response.status}).`);
        }

        const payload = await response.json();
        setSubscriptions(getSubscriptionRecords(payload));
      } catch (requestError) {
        if (requestError.name === "AbortError") {
          return;
        }

        console.error("Unable to load subscription details.", requestError);
        setError("Subscription details could not be loaded. Please try again later.");
      } finally {
        if (!controller.signal.aborted) {
          setIsLoading(false);
        }
      }
    };

    loadSubscriptions();

    return () => controller.abort();
  }, [authStatus]);

  return (
    <section className="mt-14" aria-labelledby="subscription-details-heading">
      <h2
        id="subscription-details-heading"
        className="mb-6 text-center text-3xl font-bold"
      >
        Subscription <span className="text-primary">Details</span>
      </h2>

      {isLoading && <p role="status" className="text-center">Loading subscription details...</p>}
      {!isLoading && authStatus !== "authenticated" && (
        <p className="text-center">Sign in to view subscription details.</p>
      )}
      {!isLoading && error && <p role="alert" className="text-center text-red-600">{error}</p>}
      {!isLoading && !error && subscriptions.length === 0 && (
        <p className="text-center">No subscription details are available.</p>
      )}

      {!isLoading && !error && subscriptions.length > 0 && (
        <div className="space-y-4">
          {subscriptions.map((subscription, index) => (
            <dl
              key={subscription.subcriptionId ?? index}
              className="grid gap-3 rounded-lg bg-gray-100 p-5 sm:grid-cols-2"
            >
              <div>
                <dt className="font-semibold">Subscription ID</dt>
                <dd>{formatValue(subscription.subcriptionId)}</dd>
              </div>
              <div>
                <dt className="font-semibold">Name</dt>
                <dd>{formatValue(subscription.name)}</dd>
              </div>
              <div>
                <dt className="font-semibold">Subscription Type</dt>
                <dd>{formatValue(subscription.subcriptionType)}</dd>
              </div>
              <div>
                <dt className="font-semibold">Duration</dt>
                <dd>{formatValue(subscription.duration)}</dd>
              </div>
              <div>
                <dt className="font-semibold">Price</dt>
                <dd>{formatValue(subscription.price)}</dd>
              </div>
            </dl>
          ))}
        </div>
      )}
    </section>
  );
};

export default SubscriptionDetails;
