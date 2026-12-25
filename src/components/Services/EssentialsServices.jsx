import { GiCarWheel } from "react-icons/gi";
import { SiGoogleearthengine } from "react-icons/si";
import { MdDesignServices } from "react-icons/md";
import { IoSettings } from "react-icons/io5";
import ServiceCards from "./ServiceCards";

const EssentialsServices = () => (
  <section className="container mt-10 grid grid-cols-1 gap-5 md:grid-cols-2 lg:grid-cols-3">
    <ServiceCards
      icon={<GiCarWheel className="mx-auto text-green-500" size={48} />}
      title="Loans"
    />
    <ServiceCards
      icon={
        <SiGoogleearthengine className="mx-auto text-green-500" size={48} />
      }
      title="Insurance"
    />
    <ServiceCards
      icon={<MdDesignServices className="mx-auto text-green-500" size={48} />}
      title="Wheel Services"
    />
    <ServiceCards
      icon={<IoSettings className="mx-auto text-green-500" size={48} />}
      title="RTO Services"
    />
  </section>
);

export default EssentialsServices;
