import { FaCar } from "react-icons/fa";
import { SiCoronaengine } from "react-icons/si";
import ServiceCards from "./ServiceCards";

const BuildShopServices = () => (
  <section className="container mt-10 grid grid-cols-1 gap-5 md:grid-cols-2 lg:grid-cols-3">
    <ServiceCards
      icon={<FaCar className="mx-auto text-green-500" size={48} />}
      title="Body Service"
    />
    <ServiceCards
      icon={
        <SiCoronaengine className="mx-auto text-green-500" size={48} />
      }
      title="Wheel Modifications"
    />
    <ServiceCards
      icon={
        <SiCoronaengine className="mx-auto text-green-500" size={48} />
      }
      title="Find Dealers"
    />
    <ServiceCards
      icon={
        <SiCoronaengine className="mx-auto text-green-500" size={48} />
      }
      title="XYZ"
    />
    <ServiceCards
      icon={
        <SiCoronaengine className="mx-auto text-green-500" size={48} />
      }
      title="ABC"
    />
  </section>
);

export default BuildShopServices;
