import WheelCatalog from "./WheelCatalog";

const NewCars = () => (
  <section className="container mt-10">
    <h2 className="text-center text-3xl font-bold">
      New <span className="text-primary">Cars</span>
    </h2>
    <p className="mt-3 text-center text-gray-700">
      Explore the current car listings.
    </p>
    <WheelCatalog />
  </section>
);

export default NewCars;
