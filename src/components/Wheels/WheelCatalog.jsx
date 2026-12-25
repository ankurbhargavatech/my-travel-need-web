import WheelCard from "./WheelCard";
import { wheelListings } from "./wheelListings";

const WheelCatalog = () => (
  <div className="container mt-5 grid grid-cols-1 gap-5 md:grid-cols-2 lg:grid-cols-3">
    {wheelListings.map((wheel) => (
      <WheelCard
        key={wheel.id}
        img={wheel.img}
        name={wheel.name}
        price={wheel.price}
      />
    ))}
  </div>
);

export default WheelCatalog;
