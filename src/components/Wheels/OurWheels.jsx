import { NavLink, Outlet } from "react-router-dom";
import { FaCar, FaCarSide } from "react-icons/fa";

const wheelSections = [
  { label: "Used Cars", path: "usedcars", Icon: FaCar },
  { label: "New Cars", path: "newcars", Icon: FaCarSide },
];

const OurWheels = () => (
  <>
    <div className="container pt-24">
      
      <nav
        aria-label="Wheel categories"
        className="mt-8 grid grid-cols-2 gap-4"
      >
        {wheelSections.map(({ label, path, Icon }) => (
          <NavLink
            key={path}
            to={`/wheels/${path}`}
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
    <Outlet />
  </>
);

export default OurWheels;
