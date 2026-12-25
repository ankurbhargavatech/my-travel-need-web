import React from "react";
import Navbar from "../components/Navbar";
import Footer from "../components/Footer";

const FooterInfoPage = ({ title, description }) => (
  <>
    <Navbar />
    <main className="container min-h-[60vh] px-4 pb-16 pt-32">
      <h1 className="mb-4 text-3xl font-bold text-secondary">{title}</h1>
      <p className="text-lg text-gray-700">{description}</p>
    </main>
    <Footer />
  </>
);

export default FooterInfoPage;
