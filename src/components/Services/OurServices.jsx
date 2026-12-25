import { NavLink } from "react-router-dom";
import { FaShoppingCart, FaTools } from "react-icons/fa";

const serviceSections = [
  { label: "Essentials", path: "essentials", Icon: FaTools },
  { label: "Build & Shop", path: "build-shop", Icon: FaShoppingCart },
];

const OurServices = () => (
  <div className="container pt-24">
    <h1 className="text-center text-4xl font-bold">
      Our <span className="text-primary">Services</span>
    </h1>
    <nav
      aria-label="Service sections"
      className="mt-8 grid grid-cols-2 gap-4"
    >
      {serviceSections.map(({ label, path, Icon }) => (
        <NavLink
          key={path}
          to={`/services/${path}`}
          className={({ isActive }) =>
            `flex flex-col items-center justify-center gap-2 rounded-lg px-3 py-4 text-center transition ${
              isActive
                ? "bg-primary text-white"
                : "bg-gray-100 text-secondary hover:bg-gray-200"
            }`
          }
        >
          <Icon size={24} aria-hidden="true" />
          <span>{label}</span>
        </NavLink>
      ))}
    </nav>
  </div>
);

export default OurServices;
