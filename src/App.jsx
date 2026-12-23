import { BrowserRouter, Navigate, Routes, Route } from "react-router-dom";
import { useAuthenticator } from "@aws-amplify/ui-react";
import Home from "./pages/Home";
import About from "./pages/About";
import Cars from "./pages/Cars";
import Services from "./pages/Services";
import NewsAndEvents from "./pages/NewsAndEvents";
import Sellers from "./pages/Sellers";
import CarDetails from "./pages/CarDetails";
import PWAUpdatePrompt from "./components/PWAUpdatePrompt";

import '@aws-amplify/ui-react/styles.css';

const SellerOnlyRoute = () => {
  const { authStatus } = useAuthenticator();

  if (authStatus === "configuring") {
    return <div>Loading...</div>;
  }

  return authStatus === "authenticated" ? (
    <Sellers />
  ) : (
    <Navigate to="/" replace />
  );
};



export default function App() {
  return (
    <>
      <PWAUpdatePrompt />
      <BrowserRouter>
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/about" element={<About />} />
          <Route path="/cars/:id" element={<CarDetails />} /> 
          <Route path="/cars" element={<Cars />} />
          <Route path="/services" element={<Services />} />
          <Route path="/sellers" element={<SellerOnlyRoute />} />
          <Route path="/newsandevents" element={<NewsAndEvents />} />
        </Routes>
      </BrowserRouter>
    </>
  );
}





/* 
const App = () => {
  return (
   
  );
};

export default App; */
