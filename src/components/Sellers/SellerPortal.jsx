import { useEffect, useState } from "react";
import { fetchAuthSession } from "aws-amplify/auth";

const SUBSCRIPTION_KEY = "wheels-deal-seller-subscription";
const CARS_KEY = "wheels-deal-seller-cars";
const MONTHLY_PRICE = 19;
/* const SUBSCRIPTION_API_URL = `${(import.meta.env.VITE_API_BASE_URL || "").replace(
  /\/$/,
  ""
)}/api/subscription`; */

 const SUBSCRIPTION_API_URL = `https://044arcc5f6.execute-api.ap-south-1.amazonaws.com/Devtest/api/Subcriptions`;


const SUBSCRIPTION_TYPES = [
  { value: "individual", label: "Individual seller" },
  { value: "dealership", label: "Dealership" },
];
const SUBSCRIPTION_DURATIONS = [1, 3, 6, 12];

const readStoredValue = (key, fallback) => {
  try {
    const storedValue = localStorage.getItem(key);
    return storedValue ? JSON.parse(storedValue) : fallback;
  } catch (error) {
    console.error(`Unable to read ${key} from local storage.`, error);
    return fallback;
  }
};

const emptyCar = { make: "", model: "", year: "", price: "", description: "" };

const SellerPortal = () => {
  const [subscription, setSubscription] = useState(() => {
    const storedSubscription = readStoredValue(SUBSCRIPTION_KEY, false);
    return storedSubscription === true ||
      (storedSubscription && typeof storedSubscription === "object")
      ? storedSubscription
      : false;
  });
  const [cars, setCars] = useState(() => {
    const storedCars = readStoredValue(CARS_KEY, []);
    return Array.isArray(storedCars) ? storedCars : [];
  });
  const [editingCar, setEditingCar] = useState(null);
  const [formValues, setFormValues] = useState(emptyCar);
  const [isFormOpen, setIsFormOpen] = useState(false);
  const [isPurchaseOpen, setIsPurchaseOpen] = useState(false);
  const [isPaymentScreenOpen, setIsPaymentScreenOpen] = useState(false);
  const [isPaymentSubmitting, setIsPaymentSubmitting] = useState(false);
  const [paymentError, setPaymentError] = useState("");
  const [subscriptionType, setSubscriptionType] = useState("individual");
  const [subscriptionDuration, setSubscriptionDuration] = useState(1);

  useEffect(() => {
    try {
      localStorage.setItem(SUBSCRIPTION_KEY, JSON.stringify(subscription));
    } catch (error) {
      console.error("Unable to save the seller subscription status.", error);
    }
  }, [subscription]);

  useEffect(() => {
    try {
      localStorage.setItem(CARS_KEY, JSON.stringify(cars));
    } catch (error) {
      console.error("Unable to save seller cars.", error);
    }
  }, [cars]);

  const startAddingCar = () => {
    setEditingCar(null);
    setFormValues(emptyCar);
    setIsFormOpen(true);
  };

  const startEditingCar = (car) => {
    setEditingCar(car.id);
    setIsFormOpen(true);
    setFormValues({
      make: car.make,
      model: car.model,
      year: car.year,
      price: car.price,
      description: car.description || "",
    });
  };

  const handleSubmit = (event) => {
    event.preventDefault();
    const car = {
      ...formValues,
      year: Number(formValues.year),
      price: Number(formValues.price),
    };

    if (editingCar) {
      setCars((currentCars) =>
        currentCars.map((currentCar) =>
          currentCar.id === editingCar ? { ...currentCar, ...car } : currentCar
        )
      );
    } else {
      setCars((currentCars) => [
        ...currentCars,
        { ...car, id: `${Date.now()}-${Math.random().toString(36).slice(2)}` },
      ]);
    }

    setEditingCar(null);
    setFormValues(emptyCar);
    setIsFormOpen(false);
  };

  const deleteCar = (carId) => {
    if (window.confirm("Are you sure you want to delete this car?")) {
      setCars((currentCars) => currentCars.filter((car) => car.id !== carId));
    }
  };

  const buySubscription = (event) => {
    event.preventDefault();
    setIsPurchaseOpen(false);
    setPaymentError("");
    setIsPaymentScreenOpen(true);
  };

  const completeDemoPayment = async () => {
    setIsPaymentSubmitting(true);
    setPaymentError("");

    try {
      const session = await fetchAuthSession();
      const accessToken = session.tokens?.accessToken?.toString();

      if (!accessToken) {
        throw new Error("The signed-in session has no access token.");
      }

      const response = await fetch(SUBSCRIPTION_API_URL, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${accessToken}`,
        },
        body: JSON.stringify({
          type: subscriptionType,
          durationMonths: Number(subscriptionDuration),
          amount: MONTHLY_PRICE * Number(subscriptionDuration) * 100,
          currency: "INR",
          paymentStatus: "demo_paid",
        }),
      });

      if (!response.ok) {
        throw new Error(`Subscription API request failed (${response.status}).`);
      }

      setSubscription({
        type: subscriptionType,
        durationMonths: Number(subscriptionDuration),
        purchasedAt: new Date().toISOString(),
      });
      setIsPaymentScreenOpen(false);
    } catch (error) {
      console.error("Unable to save the seller subscription.", error);
      setPaymentError(
        "The subscription could not be saved. Check your connection and try again."
      );
    } finally {
      setIsPaymentSubmitting(false);
    }
  };

  const hasSubscription = Boolean(subscription);
  const selectedType = SUBSCRIPTION_TYPES.find(
    (type) => type.value === subscriptionType
  );

  return (
    <main className="container min-h-[65vh] pt-28 pb-16">
      <header className="mb-10 text-center">
        <p className="mb-2 font-semibold uppercase tracking-widest text-primary">
          Seller portal
        </p>
        <h1 className="text-4xl font-bold text-secondary">
          Sell With <span className="text-primary">Us</span>
        </h1>
        <p className="mx-auto mt-3 max-w-xl text-gray-600">
          Manage your listings and reach buyers looking for their next car.
        </p>
      </header>

      {!hasSubscription ? (
        <section className="mx-auto max-w-2xl rounded-2xl border border-gray-200 bg-white p-8 text-center shadow-lg">
          <div className="mx-auto mb-5 flex h-14 w-14 items-center justify-center rounded-full bg-orange-100 text-2xl text-primary">
            ★
          </div>
          <h2 className="text-2xl font-bold text-secondary">
            A seller subscription is required
          </h2>
          <p className="mt-3 text-gray-600">
            Subscribe to start listing and managing your cars on WheelsDeal.
          </p>
          <div className="mx-auto my-6 max-w-sm rounded-xl bg-gray-50 p-5">
            <p className="text-sm font-semibold uppercase tracking-wide text-gray-500">
              Seller plan
            </p>
            <p className="mt-2 text-3xl font-bold text-secondary">
              ${MONTHLY_PRICE} <span className="text-base font-medium text-gray-500">/ month</span>
            </p>
            <p className="mt-2 text-sm text-gray-600">
              Create and manage your car listings.
            </p>
          </div>
          <button
            type="button"
            onClick={() => setIsPurchaseOpen(true)}
            className="rounded-md bg-primary px-6 py-3 font-semibold text-white transition hover:bg-orange-600"
          >
            Buy subscription
          </button>
          {isPurchaseOpen && !isPaymentScreenOpen && (
            <form
              onSubmit={buySubscription}
              className="mx-auto mt-6 max-w-sm rounded-xl border border-gray-200 p-5 text-left"
            >
              <h3 className="text-lg font-bold text-secondary">
                Choose your subscription
              </h3>
              <label className="mt-4 block text-sm font-medium text-gray-700">
                Subscription type
                <select
                  value={subscriptionType}
                  onChange={(event) => setSubscriptionType(event.target.value)}
                  className="mt-1 w-full rounded-md border border-gray-300 bg-white px-3 py-2"
                >
                  {SUBSCRIPTION_TYPES.map((type) => (
                    <option key={type.value} value={type.value}>
                      {type.label}
                    </option>
                  ))}
                </select>
              </label>
              <label className="mt-4 block text-sm font-medium text-gray-700">
                Subscription duration
                <select
                  value={subscriptionDuration}
                  onChange={(event) =>
                    setSubscriptionDuration(Number(event.target.value))
                  }
                  className="mt-1 w-full rounded-md border border-gray-300 bg-white px-3 py-2"
                >
                  {SUBSCRIPTION_DURATIONS.map((months) => (
                    <option key={months} value={months}>
                      {months} {months === 1 ? "month" : "months"}
                    </option>
                  ))}
                </select>
              </label>
              <p className="mt-4 text-sm text-gray-600">
                {selectedType?.label} · ${MONTHLY_PRICE} × {subscriptionDuration}{" "}
                {subscriptionDuration === 1 ? "month" : "months"} ={" "}
                <span className="font-bold text-secondary">
                  ${(MONTHLY_PRICE * subscriptionDuration).toLocaleString()}
                </span>
              </p>
              <div className="mt-5 flex gap-3">
                <button
                  type="submit"
                  className="rounded-md bg-primary px-5 py-2 font-semibold text-white transition hover:bg-orange-600"
                >
                  Confirm subscription
                </button>
                <button
                  type="button"
                  onClick={() => setIsPurchaseOpen(false)}
                  className="rounded-md border border-gray-300 px-5 py-2 font-semibold text-secondary hover:bg-gray-50"
                >
                  Cancel
                </button>
              </div>
            </form>
          )}
          {isPaymentScreenOpen && (
            <section className="mx-auto mt-6 max-w-sm rounded-xl border border-gray-200 p-5 text-left">
              <h3 className="text-lg font-bold text-secondary">Payment</h3>
              <p className="mt-3 text-sm text-gray-600">
                {selectedType?.label} · {subscriptionDuration}{" "}
                {subscriptionDuration === 1 ? "month" : "months"}
              </p>
              <p className="mt-1 text-xl font-bold text-secondary">
                ${(MONTHLY_PRICE * subscriptionDuration).toLocaleString()} USD
              </p>
              <p className="mt-3 rounded-md bg-amber-50 p-3 text-sm text-amber-800">
                Demo checkout only. No payment will be processed or card details collected.
              </p>
              {paymentError && (
                <p role="alert" className="mt-3 text-sm text-red-600">
                  {paymentError}
                </p>
              )}
              <div className="mt-5 flex flex-wrap gap-3">
                <button
                  type="button"
                  onClick={completeDemoPayment}
                  disabled={isPaymentSubmitting}
                  className="rounded-md bg-primary px-5 py-2 font-semibold text-white transition hover:bg-orange-600 disabled:cursor-not-allowed disabled:opacity-60"
                >
                  {isPaymentSubmitting
                    ? "Saving subscription..."
                    : "Complete demo payment"}
                </button>
                <button
                  type="button"
                  onClick={() => {
                    setPaymentError("");
                    setIsPaymentScreenOpen(false);
                    setIsPurchaseOpen(true);
                  }}
                  disabled={isPaymentSubmitting}
                  className="rounded-md border border-gray-300 px-5 py-2 font-semibold text-secondary hover:bg-gray-50 disabled:cursor-not-allowed disabled:opacity-60"
                >
                  Back
                </button>
              </div>
            </section>
          )}
          <p className="mt-3 text-xs text-gray-500">
            Demo checkout only. Subscription details are saved to this browser after the API confirms they were saved.
          </p>
        </section>
      ) : (
        <section>
          <div className="mb-6 flex flex-col gap-4 rounded-xl bg-orange-50 p-5 sm:flex-row sm:items-center sm:justify-between">
            <div>
              <p className="font-bold text-secondary">Subscription active</p>
              <p className="text-sm text-gray-600">
                {typeof subscription === "object"
                  ? `${SUBSCRIPTION_TYPES.find((type) => type.value === subscription.type)?.label || "Seller"} plan · ${subscription.durationMonths} ${subscription.durationMonths === 1 ? "month" : "months"}`
                  : "Your seller subscription is active."}{" "}
                Your listings are saved in this browser.
              </p>
            </div>
            <button
              type="button"
              onClick={startAddingCar}
              className="rounded-md bg-primary px-5 py-3 font-semibold text-white transition hover:bg-orange-600"
            >
              + Add a car
            </button>
          </div>

          {isFormOpen && (
            <form
              onSubmit={handleSubmit}
              className="mb-8 rounded-xl border border-gray-200 bg-white p-6 shadow-sm"
            >
              <h2 className="mb-5 text-xl font-bold text-secondary">
                {editingCar ? "Update car" : "Add a car"}
              </h2>
              <div className="grid gap-4 sm:grid-cols-2">
                <label className="text-sm font-medium text-gray-700">
                  Make
                  <input
                    required
                    value={formValues.make}
                    onChange={(event) =>
                      setFormValues({ ...formValues, make: event.target.value })
                    }
                    className="mt-1 w-full rounded-md border border-gray-300 px-3 py-2"
                    placeholder="Toyota"
                  />
                </label>
                <label className="text-sm font-medium text-gray-700">
                  Model
                  <input
                    required
                    value={formValues.model}
                    onChange={(event) =>
                      setFormValues({ ...formValues, model: event.target.value })
                    }
                    className="mt-1 w-full rounded-md border border-gray-300 px-3 py-2"
                    placeholder="Camry"
                  />
                </label>
                <label className="text-sm font-medium text-gray-700">
                  Year
                  <input
                    required
                    type="number"
                    min="1900"
                    max="2100"
                    value={formValues.year}
                    onChange={(event) =>
                      setFormValues({ ...formValues, year: event.target.value })
                    }
                    className="mt-1 w-full rounded-md border border-gray-300 px-3 py-2"
                    placeholder="2022"
                  />
                </label>
                <label className="text-sm font-medium text-gray-700">
                  Price ($)
                  <input
                    required
                    type="number"
                    min="0"
                    step="0.01"
                    value={formValues.price}
                    onChange={(event) =>
                      setFormValues({ ...formValues, price: event.target.value })
                    }
                    className="mt-1 w-full rounded-md border border-gray-300 px-3 py-2"
                    placeholder="25000"
                  />
                </label>
                <label className="text-sm font-medium text-gray-700 sm:col-span-2">
                  Description
                  <textarea
                    value={formValues.description}
                    onChange={(event) =>
                      setFormValues({
                        ...formValues,
                        description: event.target.value,
                      })
                    }
                    rows="3"
                    className="mt-1 w-full rounded-md border border-gray-300 px-3 py-2"
                    placeholder="Add details buyers should know"
                  />
                </label>
              </div>
              <div className="mt-5 flex gap-3">
                <button
                  type="submit"
                  className="rounded-md bg-primary px-5 py-2 font-semibold text-white hover:bg-orange-600"
                >
                  {editingCar ? "Save changes" : "Add car"}
                </button>
                <button
                  type="button"
                  onClick={() => {
                    setEditingCar(null);
                    setFormValues(emptyCar);
                    setIsFormOpen(false);
                  }}
                  className="rounded-md border border-gray-300 px-5 py-2 font-semibold text-secondary hover:bg-gray-50"
                >
                  Cancel
                </button>
              </div>
            </form>
          )}

          <h2 className="mb-4 text-2xl font-bold text-secondary">Your cars</h2>
          {cars.length === 0 ? (
            <div className="rounded-xl border border-dashed border-gray-300 bg-gray-50 p-10 text-center">
              <p className="font-semibold text-secondary">No cars listed yet</p>
              <p className="mt-1 text-sm text-gray-600">
                Add your first car to get started.
              </p>
            </div>
          ) : (
            <div className="grid gap-5 md:grid-cols-2">
              {cars.map((car) => (
                <article
                  key={car.id}
                  className="rounded-xl border border-gray-200 bg-white p-5 shadow-sm"
                >
                  <div className="flex flex-col justify-between gap-3 sm:flex-row">
                    <div>
                      <p className="text-sm font-semibold text-primary">
                        {car.year}
                      </p>
                      <h3 className="text-xl font-bold text-secondary">
                        {car.make} {car.model}
                      </h3>
                    </div>
                    <p className="text-lg font-bold text-secondary">
                      ${Number(car.price).toLocaleString()}
                    </p>
                  </div>
                  {car.description && (
                    <p className="mt-3 text-sm text-gray-600">
                      {car.description}
                    </p>
                  )}
                  <div className="mt-5 flex gap-3">
                    <button
                      type="button"
                      onClick={() => startEditingCar(car)}
                      className="rounded-md border border-secondary px-4 py-2 text-sm font-semibold text-secondary hover:bg-gray-100"
                    >
                      Edit
                    </button>
                    <button
                      type="button"
                      onClick={() => deleteCar(car.id)}
                      className="rounded-md border border-red-600 px-4 py-2 text-sm font-semibold text-red-600 hover:bg-red-50"
                    >
                      Delete
                    </button>
                  </div>
                </article>
              ))}
            </div>
          )}
        </section>
      )}
    </main>
  );
};

export default SellerPortal;
