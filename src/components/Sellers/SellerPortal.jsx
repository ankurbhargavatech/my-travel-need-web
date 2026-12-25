import { useEffect, useState } from "react";
import { useAuthenticator } from "@aws-amplify/ui-react";
import { useNavigate } from "react-router-dom";
import {
  FaArrowRight,
  FaCarSide,
  FaCheckCircle,
  FaClipboardCheck,
  FaImage,
  FaTag,
  FaUserShield,
} from "react-icons/fa";
import {
  getSellerSubscriptionStorageKey,
  isSellerSubscriptionActive,
} from "./sellerSubscription";

const CARS_KEY = "wheels-deal-seller-cars";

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

const SELLING_STEPS = [
  {
    number: "01",
    title: "Create your listing",
    description:
      "Add your car details, set an asking price, and give buyers a clear picture of your vehicle.",
    Icon: FaCarSide,
  },
  {
    number: "02",
    title: "Connect with buyers",
    description:
      "Keep your listing up to date and manage buyer interest from your seller portal.",
    Icon: FaCheckCircle,
  },
];

const SELLER_TOOLS = [
  {
    title: "Price it right",
    description:
      "Choose a fair, competitive asking price to help serious buyers find your car.",
    Icon: FaTag,
  },
  {
    title: "Add clear photos",
    description:
      "Show the exterior, interior, and key details with bright, recent photos.",
    Icon: FaImage,
  },
  {
    title: "Complete your details",
    description:
      "Accurate make, model, year, and pricing help buyers compare your listing.",
    Icon: FaClipboardCheck,
  },
  {
    title: "Stay safe",
    description:
      "Keep conversations and vehicle handovers transparent, and verify buyer details.",
    Icon: FaUserShield,
  },
];

const SellerPortal = () => {
  const { authStatus, user } = useAuthenticator();
  const navigate = useNavigate();
  const isAuthenticated = authStatus === "authenticated";
  const sellerId = user?.username || user?.userId;
  const carsStorageKey = sellerId ? `${CARS_KEY}:${sellerId}` : null;
  const subscriptionStorageKey = sellerId
    ? getSellerSubscriptionStorageKey(sellerId)
    : null;
  const [cars, setCars] = useState([]);
  const [loadedCarsKey, setLoadedCarsKey] = useState(null);
  const [subscription, setSubscription] = useState(null);
  const [loadedSubscriptionKey, setLoadedSubscriptionKey] = useState(null);
  const [editingCar, setEditingCar] = useState(null);
  const [formValues, setFormValues] = useState(emptyCar);
  const [isFormOpen, setIsFormOpen] = useState(false);

  useEffect(() => {
    if (!isAuthenticated || !carsStorageKey) {
      setCars([]);
      setLoadedCarsKey(null);
      return;
    }

    const storedCars = readStoredValue(carsStorageKey, []);
    setCars(Array.isArray(storedCars) ? storedCars : []);
    setLoadedCarsKey(carsStorageKey);
  }, [carsStorageKey, isAuthenticated]);

  useEffect(() => {
    if (!isAuthenticated || !subscriptionStorageKey) {
      setSubscription(null);
      setLoadedSubscriptionKey(null);
      return;
    }

    setSubscription(readStoredValue(subscriptionStorageKey, null));
    setLoadedSubscriptionKey(subscriptionStorageKey);
  }, [isAuthenticated, subscriptionStorageKey]);

  useEffect(() => {
    if (
      !isAuthenticated ||
      !carsStorageKey ||
      loadedCarsKey !== carsStorageKey
    ) {
      return;
    }

    try {
      localStorage.setItem(carsStorageKey, JSON.stringify(cars));
    } catch (error) {
      console.error("Unable to save seller cars.", error);
    }
  }, [cars, carsStorageKey, isAuthenticated, loadedCarsKey]);

  const hasActiveSubscription =
    loadedSubscriptionKey === subscriptionStorageKey &&
    isSellerSubscriptionActive(subscription);
  const isSubscriptionLoading =
    isAuthenticated &&
    Boolean(subscriptionStorageKey) &&
    loadedSubscriptionKey !== subscriptionStorageKey;

  useEffect(() => {
    if (
      !isAuthenticated ||
      !carsStorageKey ||
      loadedCarsKey !== carsStorageKey ||
      isSubscriptionLoading ||
      hasActiveSubscription
    ) {
      return;
    }

    setCars((currentCars) =>
      currentCars.some((car) => car.isListed)
        ? currentCars.map((car) => ({ ...car, isListed: false }))
        : currentCars,
    );
  }, [
    carsStorageKey,
    hasActiveSubscription,
    isAuthenticated,
    isSubscriptionLoading,
    loadedCarsKey,
  ]);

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
        {
          ...car,
          isListed: false,
          id: `${Date.now()}-${Math.random().toString(36).slice(2)}`,
        },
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

  const toggleCarListing = (carId) => {
    const car = cars.find((item) => item.id === carId);

    if (!car) {
      return;
    }

    if (!car.isListed && !hasActiveSubscription) {
      navigate("/my-profile#seller-subscription", {
        state: { returnTo: "/sellers" },
      });
      return;
    }

    setCars((currentCars) =>
      currentCars.map((currentCar) =>
        currentCar.id === carId
          ? { ...currentCar, isListed: !currentCar.isListed }
          : currentCar,
      ),
    );
  };

  const requestSignIn = () => {
    navigate("/sellers", {
      state: { showAuthDialog: true, redirectTo: "/sellers" },
    });
  };

  const startSelling = () => {
    if (!isAuthenticated) {
      requestSignIn();
      return;
    }

    startAddingCar();
    document
      .getElementById("seller-management")
      ?.scrollIntoView({ behavior: "smooth" });
  };

  const viewExistingListings = () => {
    if (!isAuthenticated) {
      requestSignIn();
      return;
    }

    document
      .getElementById("seller-listings")
      ?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <main className="min-h-[65vh] bg-gray-50 pb-16 pt-24">
      <section className="container">
        <div className="grid gap-8 overflow-hidden rounded-3xl bg-secondary p-7 text-white shadow-xl md:grid-cols-[1.2fr_0.8fr] md:items-center md:p-12">
          <div>
            <p className="mb-3 font-semibold uppercase tracking-[0.2em] text-orange-300">
              Seller portal
            </p>
            <h1 className="max-w-2xl text-4xl font-bold leading-tight md:text-5xl">
              Sell your car in a few simple steps
            </h1>
            <p className="mt-4 max-w-xl text-gray-200">
              Create a clear listing, manage it in one place, and connect with
              people looking for their next car.
            </p>
            <div className="mt-7 flex flex-wrap gap-3">
              <button
                type="button"
                onClick={startSelling}
                className="inline-flex items-center gap-2 rounded-md bg-primary px-6 py-3 font-semibold text-white transition hover:bg-orange-600"
              >
                Start selling <FaArrowRight aria-hidden="true" />
              </button>
              <button
                type="button"
                onClick={viewExistingListings}
                className="rounded-md border border-white/50 px-6 py-3 font-semibold text-white transition hover:bg-white/10"
              >
                Already listed your car?
              </button>
            </div>
          </div>
          <div className="rounded-2xl bg-white p-6 text-secondary shadow-lg md:p-8">
            <div className="mb-5 flex h-12 w-12 items-center justify-center rounded-full bg-orange-100 text-primary">
              <FaCarSide size={24} aria-hidden="true" />
            </div>
            <h2 className="text-2xl font-bold">Your seller dashboard</h2>
            <p className="mt-2 text-gray-600">
              Create and update your car listings, with your seller tools close
              at hand.
            </p>
            <ul className="mt-5 space-y-3 text-sm text-gray-700">
              <li className="flex items-center gap-2">
                <FaCheckCircle className="text-primary" aria-hidden="true" />
                Simple listing management
              </li>
              <li className="flex items-center gap-2">
                <FaCheckCircle className="text-primary" aria-hidden="true" />
                Tips to make your ad stand out
              </li>
              <li className="flex items-center gap-2">
                <FaCheckCircle className="text-primary" aria-hidden="true" />
                Edit or remove your listing anytime
              </li>
            </ul>
          </div>
        </div>
      </section>

      <section className="container mt-12">
        <div className="grid gap-5 rounded-2xl border border-orange-200 bg-orange-50 p-6 md:grid-cols-[1fr_auto] md:items-center md:p-8">
          <div>
            <p className="text-sm font-semibold uppercase tracking-widest text-primary">
              Returning seller?
            </p>
            <h2 className="mt-1 text-2xl font-bold text-secondary">
              Already listed your car?
            </h2>
            <p className="mt-2 text-gray-700">
              Head to your seller area to review, edit, or manage your saved
              listings.
            </p>
          </div>
          <button
            type="button"
            onClick={viewExistingListings}
            className="inline-flex items-center justify-center gap-2 rounded-md border border-secondary px-5 py-3 font-semibold text-secondary transition hover:bg-white"
          >
            Check your listings <FaArrowRight aria-hidden="true" />
          </button>
        </div>
      </section>

      <section className="container mt-14">
        <div className="text-center">
          <p className="font-semibold uppercase tracking-widest text-primary">
            Get started
          </p>
          <h2 className="mt-2 text-3xl font-bold text-secondary">
            Sell your car in 2 easy steps
          </h2>
        </div>
        <div className="mt-6 grid gap-5 md:grid-cols-2">
          {SELLING_STEPS.map(({ number, title, description, Icon }) => (
            <article
              key={number}
              className="flex gap-4 rounded-2xl border border-gray-200 bg-white p-6 shadow-sm"
            >
              <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-orange-100 text-primary">
                <Icon size={22} aria-hidden="true" />
              </div>
              <div>
                <p className="text-sm font-bold tracking-widest text-primary">
                  STEP {number}
                </p>
                <h3 className="mt-1 text-xl font-bold text-secondary">
                  {title}
                </h3>
                <p className="mt-2 text-gray-600">{description}</p>
              </div>
            </article>
          ))}
        </div>
      </section>

      <section className="container mt-14">
        <div className="text-center">
          <p className="font-semibold uppercase tracking-widest text-primary">
            Seller resources
          </p>
          <h2 className="mt-2 text-3xl font-bold text-secondary">
            Tools for car sellers
          </h2>
          <p className="mx-auto mt-3 max-w-2xl text-gray-600">
            Make your listing more useful to buyers with these practical
            selling tips.
          </p>
        </div>
        <div className="mt-6 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {SELLER_TOOLS.map(({ title, description, Icon }) => (
            <article
              key={title}
              className="rounded-2xl border border-gray-200 bg-white p-6 shadow-sm"
            >
              <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-orange-100 text-primary">
                <Icon size={21} aria-hidden="true" />
              </div>
              <h3 className="mt-4 text-lg font-bold text-secondary">{title}</h3>
              <p className="mt-2 text-sm leading-6 text-gray-600">
                {description}
              </p>
            </article>
          ))}
        </div>
      </section>

      {!isAuthenticated ? (
        <section id="seller-signin" className="container mt-14 scroll-mt-28">
          <div className="mx-auto max-w-2xl rounded-2xl border border-gray-200 bg-white p-8 text-center shadow-lg">
            <div className="mx-auto mb-5 flex h-14 w-14 items-center justify-center rounded-full bg-orange-100 text-primary">
              <FaUserShield size={26} aria-hidden="true" />
            </div>
            <h2 className="text-2xl font-bold text-secondary">
              Log in to add and manage your car
            </h2>
            <p className="mt-3 text-gray-600">
              Sign in to add cars and manage your listings. An active seller
              subscription is required before you can publish a car.
            </p>
            <button
              type="button"
              onClick={requestSignIn}
              className="mt-6 rounded-md bg-primary px-6 py-3 font-semibold text-white transition hover:bg-orange-600"
            >
              Log in to continue
            </button>
          </div>
        </section>
      ) : (
        <section
          id="seller-management"
          className="container mt-14 scroll-mt-28"
        >
          <div className="mb-6 flex flex-col gap-4 rounded-xl bg-orange-50 p-5 sm:flex-row sm:items-center sm:justify-between">
            <div>
              <p className="font-bold text-secondary">Seller account</p>
              <p className="text-sm text-gray-600">
                Signed in as {sellerId || "seller"}.{" "}
                {hasActiveSubscription
                  ? "Your subscription is active."
                  : "You can add cars now; an active subscription is required to list them."}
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

          <div id="seller-listings" className="scroll-mt-28">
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
                        <div className="flex flex-wrap items-center gap-2">
                          <p className="text-sm font-semibold text-primary">
                            {car.year}
                          </p>
                          <span
                            className={`rounded-full px-3 py-1 text-xs font-semibold ${
                              car.isListed
                                ? "bg-green-100 text-green-800"
                                : "bg-gray-100 text-gray-600"
                            }`}
                          >
                            {car.isListed ? "Listed" : "Unlisted draft"}
                          </span>
                        </div>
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
                    <div className="mt-5 flex flex-wrap gap-3">
                      <button
                        type="button"
                        onClick={() => toggleCarListing(car.id)}
                        disabled={isSubscriptionLoading}
                        className={`rounded-md border px-4 py-2 text-sm font-semibold transition disabled:cursor-wait disabled:opacity-60 ${
                          car.isListed
                            ? "border-orange-600 text-orange-700 hover:bg-orange-50"
                            : "border-primary bg-primary text-white hover:bg-orange-600"
                        }`}
                      >
                        {isSubscriptionLoading
                          ? "Checking subscription..."
                          : car.isListed
                            ? "Unlist car"
                            : "List car"}
                      </button>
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
          </div>
        </section>
      )}
    </main>
  );
};

export default SellerPortal;
