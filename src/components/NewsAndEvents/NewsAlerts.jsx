import { NavLink } from "react-router-dom";
import {
  FaCalendarDays,
  FaNewspaper,
  FaRss,
  FaUsers,
} from "react-icons/fa6";

const latestSections = [
  { label: "News and Media", path: "news-media", Icon: FaNewspaper },
  { label: "Feeds", path: "feeds", Icon: FaRss },
  { label: "Events", path: "events", Icon: FaCalendarDays },
  { label: "Community", path: "community", Icon: FaUsers },
];

const NewsAlerts = () => {
  return (
    <div className=" container pt-24">
      <nav
        aria-label="Latest sections"
        className="mt-8 grid grid-cols-2 gap-4 sm:grid-cols-4"
      >
        {latestSections.map(({ label, path, Icon }) => (
          <NavLink
            key={path}
            to={`/latest/${path}`}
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
};

export default NewsAlerts;
