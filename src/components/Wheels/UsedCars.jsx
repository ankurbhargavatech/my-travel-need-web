import { useRef, useState } from "react";
import {
  FaCarSide,
  FaCity,
  FaPeopleGroup,
  FaUser,
} from "react-icons/fa6";
import { Link } from "react-router-dom";
import { wheelListings } from "./wheelListings";

const renderUsedCarCard = (car, badge) => (
  <article
    key={car.id}
    className="overflow-hidden rounded-2xl border border-gray-200 bg-white shadow-sm transition hover:-translate-y-1 hover:shadow-lg"
  >
    <img src={car.img} alt={car.name} className="h-52 w-full object-cover" />
    <div className="p-5">
      <p className="text-xs font-semibold uppercase tracking-widest text-primary">
        {badge}
      </p>
      <h3 className="mt-2 text-xl font-bold text-secondary">{car.name}</h3>
      <p className="mt-2 text-sm text-gray-600">
        {car.brand} · {car.transmission} · {car.fuelType}
      </p>
      <div className="mt-5 flex items-center justify-between gap-3">
        <p className="text-xl font-bold text-secondary">${car.price}</p>
        <Link
          to={`/wheels/${car.id}`}
          className="rounded-md bg-secondary px-4 py-2 font-semibold text-white transition hover:bg-primary"
        >
          View car
        </Link>
      </div>
    </div>
  </article>
);

const buyerProfiles = [
  {
    title: "First-time buyer",
    description: "Find an approachable first car for everyday trips.",
    Icon: FaUser,
  },
  {
    title: "Growing family",
    description: "Explore roomier options for busy family routines.",
    Icon: FaPeopleGroup,
  },
  {
    title: "City commuter",
    description: "Compare practical choices for daily city driving.",
    Icon: FaCity,
  },
  {
    title: "Car enthusiast",
    description: "Browse distinctive models and premium options.",
    Icon: FaCarSide,
  },
];

const initialFilters = { brand: "", transmission: "", fuelType: "" };

const UsedCars = () => {
  const [filters, setFilters] = useState(initialFilters);
  const listingsRef = useRef(null);

  const brands = [...new Set(wheelListings.map((car) => car.brand))];
  const transmissions = [
    ...new Set(wheelListings.map((car) => car.transmission)),
  ];
  const fuelTypes = [...new Set(wheelListings.map((car) => car.fuelType))];

  const filteredCars = wheelListings.filter(
    (car) =>
      (!filters.brand || car.brand === filters.brand) &&
      (!filters.transmission || car.transmission === filters.transmission) &&
      (!filters.fuelType || car.fuelType === filters.fuelType),
  );
  const recentlyAdded = [...wheelListings].reverse().slice(0, 3);
  const filteredRecentlyAdded = recentlyAdded.filter(
    (car) =>
      (!filters.brand || car.brand === filters.brand) &&
      (!filters.transmission || car.transmission === filters.transmission) &&
      (!filters.fuelType || car.fuelType === filters.fuelType),
  );

  const updateFilter = (name, value) => {
    setFilters((currentFilters) => ({ ...currentFilters, [name]: value }));
  };

  const browseBy = (name, value) => {
    updateFilter(name, value);
    listingsRef.current?.scrollIntoView({ behavior: "smooth" });
  };

  const findCars = (event) => {
    event.preventDefault();
    listingsRef.current?.scrollIntoView({ behavior: "smooth" });
  };

  const popularModels = wheelListings.slice(0, 4);

  return (
    <main className="bg-gray-50 pb-16">
      <section className="container pt-10">
        <div className="grid gap-8 overflow-hidden rounded-3xl bg-secondary p-6 text-white shadow-lg md:grid-cols-2 md:p-10">
          <div className="flex flex-col justify-center">
            <p className="mb-3 font-semibold uppercase tracking-widest text-primary">
              Pre-owned cars
            </p>
            <h1 className="text-4xl font-bold leading-tight md:text-5xl">
              Find a second-hand car that fits your next journey
            </h1>
            <p className="mt-4 max-w-xl text-gray-200">
              Browse the sample collection by brand, transmission, and fuel
              type to find a car that suits your needs.
            </p>
          </div>

          <form
            onSubmit={findCars}
            className="rounded-2xl bg-white p-5 text-secondary shadow-xl md:p-7"
          >
            <h2 className="mb-5 text-2xl font-bold">Find second-hand cars</h2>
            <div className="grid gap-4 sm:grid-cols-2">
              <label className="text-sm font-semibold">
                Brand
                <select
                  value={filters.brand}
                  onChange={(event) => updateFilter("brand", event.target.value)}
                  className="mt-1 w-full rounded-md border border-gray-300 bg-white px-3 py-3"
                >
                  <option value="">All brands</option>
                  {brands.map((brand) => (
                    <option key={brand} value={brand}>
                      {brand}
                    </option>
                  ))}
                </select>
              </label>
              <label className="text-sm font-semibold">
                Transmission
                <select
                  value={filters.transmission}
                  onChange={(event) =>
                    updateFilter("transmission", event.target.value)
                  }
                  className="mt-1 w-full rounded-md border border-gray-300 bg-white px-3 py-3"
                >
                  <option value="">All transmissions</option>
                  {transmissions.map((transmission) => (
                    <option key={transmission} value={transmission}>
                      {transmission}
                    </option>
                  ))}
                </select>
              </label>
              <label className="text-sm font-semibold sm:col-span-2">
                Fuel type
                <select
                  value={filters.fuelType}
                  onChange={(event) =>
                    updateFilter("fuelType", event.target.value)
                  }
                  className="mt-1 w-full rounded-md border border-gray-300 bg-white px-3 py-3"
                >
                  <option value="">All fuel types</option>
                  {fuelTypes.map((fuelType) => (
                    <option key={fuelType} value={fuelType}>
                      {fuelType}
                    </option>
                  ))}
                </select>
              </label>
            </div>
            <div className="mt-5 flex flex-wrap gap-3">
              <button
                type="submit"
                className="rounded-md bg-primary px-6 py-3 font-semibold text-white transition hover:bg-orange-600"
              >
                Find cars
              </button>
              <button
                type="button"
                onClick={() => setFilters(initialFilters)}
                className="rounded-md border border-gray-300 px-5 py-3 font-semibold text-secondary transition hover:bg-gray-100"
              >
                Clear filters
              </button>
            </div>
            <p className="mt-4 text-xs text-gray-500">
              Demo inventory: transmission and fuel specifications are sample
              values, not verified listing details.
            </p>
          </form>
        </div>
      </section>

      <section className="container mt-12">
        <h2 className="text-3xl font-bold text-secondary">
          Explore second-hand cars by
        </h2>
        <div className="mt-5 grid gap-5 md:grid-cols-3">
          <div className="rounded-2xl border border-gray-200 bg-white p-5 shadow-sm">
            <h3 className="text-xl font-bold">Brand</h3>
            <div className="mt-4 flex flex-wrap gap-2">
              {brands.map((brand) => (
                <button
                  key={brand}
                  type="button"
                  onClick={() => browseBy("brand", brand)}
                  className={`rounded-full border px-4 py-2 text-sm transition ${
                    filters.brand === brand
                      ? "border-primary bg-primary text-white"
                      : "border-gray-300 hover:border-primary hover:text-primary"
                  }`}
                >
                  {brand}
                </button>
              ))}
            </div>
          </div>
          <div className="rounded-2xl border border-gray-200 bg-white p-5 shadow-sm">
            <h3 className="text-xl font-bold">Transmission</h3>
            <div className="mt-4 flex flex-wrap gap-2">
              {transmissions.map((transmission) => (
                <button
                  key={transmission}
                  type="button"
                  onClick={() => browseBy("transmission", transmission)}
                  className={`rounded-full border px-4 py-2 text-sm transition ${
                    filters.transmission === transmission
                      ? "border-primary bg-primary text-white"
                      : "border-gray-300 hover:border-primary hover:text-primary"
                  }`}
                >
                  {transmission}
                </button>
              ))}
            </div>
          </div>
          <div className="rounded-2xl border border-gray-200 bg-white p-5 shadow-sm">
            <h3 className="text-xl font-bold">Fuel type</h3>
            <div className="mt-4 flex flex-wrap gap-2">
              {fuelTypes.map((fuelType) => (
                <button
                  key={fuelType}
                  type="button"
                  onClick={() => browseBy("fuelType", fuelType)}
                  className={`rounded-full border px-4 py-2 text-sm transition ${
                    filters.fuelType === fuelType
                      ? "border-primary bg-primary text-white"
                      : "border-gray-300 hover:border-primary hover:text-primary"
                  }`}
                >
                  {fuelType}
                </button>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section className="container mt-14">
        <h2 className="text-3xl font-bold text-secondary">
          What kind of car buyer are you?
        </h2>
        <div className="mt-5 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {buyerProfiles.map(({ title, description, Icon }) => (
            <article
              key={title}
              className="rounded-2xl border border-gray-200 bg-white p-5 shadow-sm"
            >
              <Icon className="text-primary" size={28} aria-hidden="true" />
              <h3 className="mt-4 text-lg font-bold text-secondary">{title}</h3>
              <p className="mt-2 text-sm text-gray-600">{description}</p>
            </article>
          ))}
        </div>
      </section>

      <section className="container mt-14">
        <h2 className="text-3xl font-bold text-secondary">
          Popular pre-owned cars
        </h2>
        <div className="mt-5 flex flex-wrap gap-3">
          {popularModels.map((car) => (
            <button
              key={car.id}
              type="button"
              onClick={() => browseBy("brand", car.brand)}
              className="rounded-xl border border-gray-200 bg-white px-5 py-4 text-left shadow-sm transition hover:border-primary"
            >
              <span className="block font-bold text-secondary">{car.name}</span>
              <span className="mt-1 block text-sm text-gray-600">
                Browse {car.brand} listings
              </span>
            </button>
          ))}
        </div>
      </section>

      <section ref={listingsRef} className="container mt-14 scroll-mt-8">
        <div className="flex flex-wrap items-end justify-between gap-3">
          <div>
            <p className="font-semibold uppercase tracking-widest text-primary">
              Used car listings
            </p>
            <h2 className="mt-1 text-3xl font-bold text-secondary">
              Popular used cars for sale
            </h2>
          </div>
          <p className="text-sm text-gray-600">
            {filteredCars.length} sample{" "}
            {filteredCars.length === 1 ? "listing" : "listings"}
          </p>
        </div>
        {filteredCars.length > 0 ? (
          <div className="mt-5 grid gap-5 md:grid-cols-2 lg:grid-cols-3">
            {filteredCars.map((car) => (
              renderUsedCarCard(car, "Popular listing")
            ))}
          </div>
        ) : (
          <p className="mt-5 rounded-xl bg-white p-6 text-gray-700">
            No sample cars match those filters. Try changing your selections.
          </p>
        )}
      </section>

      <section className="container mt-14">
        <div>
          <p className="font-semibold uppercase tracking-widest text-primary">
            Fresh picks
          </p>
          <h2 className="mt-1 text-3xl font-bold text-secondary">
            Recently added cars
          </h2>
        </div>
        {filteredRecentlyAdded.length > 0 ? (
          <div className="mt-5 grid gap-5 md:grid-cols-2 lg:grid-cols-3">
            {filteredRecentlyAdded.map((car) =>
              renderUsedCarCard(car, "Recently added"),
            )}
          </div>
        ) : (
          <p className="mt-5 rounded-xl bg-white p-6 text-gray-700">
            No recently added cars match those filters.
          </p>
        )}
      </section>
    </main>
  );
};

export default UsedCars;
