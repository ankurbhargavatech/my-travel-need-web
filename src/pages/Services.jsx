import { Outlet } from "react-router-dom";
import Navbar from "../components/Navbar";
import Footer from "../components/Footer";
import OurServices from "../components/Services/OurServices";

const Services = () => {
  return (
    <>
      <Navbar />
      <OurServices />
      <Outlet />
      <Footer />
    </>
  );
};

export default Services;
