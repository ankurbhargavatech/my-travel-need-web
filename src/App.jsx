import React from "react";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import Home from "./pages/Home";
import About from "./pages/About";
import Cars from "./pages/Cars";
import Services from "./pages/Services";
import NewsAndEvents from "./pages/NewsAndEvents";
import Sellers from "./pages/Sellers";
import CarDetails from "./pages/CarDetails";

const App = () => {
  return (
    <>
      <BrowserRouter>
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/about" element={<About />} />
          <Route path="/cars/:id" element={<CarDetails />} /> 
          <Route path="/cars" element={<Cars />} />
          <Route path="/services" element={<Services />} />
          <Route path="/sellers" element={<Sellers />} />
          <Route path="/newsandevents" element={<NewsAndEvents />} />
        </Routes>
      </BrowserRouter>
    </>
  );
};

export default App;
