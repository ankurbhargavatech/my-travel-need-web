import { BrowserRouter, Navigate, Routes, Route } from "react-router-dom";
import { useAuthenticator } from "@aws-amplify/ui-react";
import Home from "./pages/Home";
import About from "./pages/About";
import Wheels from "./pages/Wheels";
import UsedCars from "./components/Wheels/UsedCars";
import NewCars from "./components/Wheels/NewCars";
import Services from "./pages/Services";
import EssentialsServices from "./components/Services/EssentialsServices";
import BuildShopServices from "./components/Services/BuildShopServices";
import Latest from "./pages/Latest";
import News from "./components/NewsAndEvents/News/News";
import Feeds from "./components/NewsAndEvents/Feeds/Feeds";
import Events from "./components/NewsAndEvents/Events/Events";
import Community from "./components/NewsAndEvents/Community";
import Sellers from "./pages/Sellers";
import MyProfile from "./pages/MyProfile.jsx";
import WheelDetails from "./pages/WheelDetails";
import FooterInfoPage from "./pages/FooterInfoPage";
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
    <Navigate
      to="/"
      replace
      state={{ showAuthDialog: true, redirectTo: "/sellers" }}
    />
  );
};

const MyProfileRoute = () => {
  const { authStatus } = useAuthenticator();

  if (authStatus === "configuring") {
    return <div>Loading...</div>;
  }

  return authStatus === "authenticated" ? (
    <MyProfile />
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
          <Route path="/wheels" element={<Wheels />}>
            <Route index element={<Navigate to="usedcars" replace />} />
            <Route path="usedcars" element={<UsedCars />} />
            <Route path="newcars" element={<NewCars />} />
          </Route>
          <Route path="/wheels/:id" element={<WheelDetails />} />
          <Route path="/cars" element={<Navigate to="/wheels" replace />} />
          <Route path="/cars/:id" element={<WheelDetails />} />
          <Route path="/services" element={<Services />}>
            <Route index element={<Navigate to="essentials" replace />} />
            <Route path="essentials" element={<EssentialsServices />} />
            <Route path="build-shop" element={<BuildShopServices />} />
          </Route>
          <Route path="/sellers" element={<SellerOnlyRoute />} />
          <Route path="/my-profile" element={<MyProfileRoute />} />
          <Route path="/latest" element={<Latest />}>
            <Route index element={<Navigate to="news-media" replace />} />
            <Route path="news-media" element={<News />} />
            <Route path="feeds" element={<Feeds />} />
            <Route path="events" element={<Events />} />
            <Route path="community" element={<Community />} />
          </Route>
          <Route
            path="/partner"
            element={
              <FooterInfoPage
                title="Partner with us"
                description="We welcome organizations interested in partnering with MyMotorMart. More information will be available here soon."
              />
            }
          />
          <Route
            path="/contact"
            element={
              <FooterInfoPage
                title="Contact Us"
                description="Contact information will be available here soon."
              />
            }
          />
          <Route
            path="/privacy-policy"
            element={
              <FooterInfoPage
                title="Privacy Policy"
                description="Our privacy policy details will be published here soon."
              />
            }
          />
          <Route
            path="/faq"
            element={
              <FooterInfoPage
                title="Frequently Asked Questions"
                description="Answers to frequently asked questions will be available here soon."
              />
            }
          />
          <Route
            path="/terms-of-use"
            element={
              <FooterInfoPage
                title="Terms of Use"
                description="Our terms of use will be published here soon."
              />
            }
          />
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
