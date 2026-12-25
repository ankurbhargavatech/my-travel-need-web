import { Outlet } from "react-router-dom";
import Navbar from "../components/Navbar";
import Footer from "../components/Footer";
import NewsAlerts from "../components/NewsAndEvents/NewsAlerts";

const Latest = () => {
  return (
    <>
      <Navbar />
      <NewsAlerts />
      <Outlet />
      <Footer />
    </>
  );
};

export default Latest;

