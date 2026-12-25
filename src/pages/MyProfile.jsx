import { useAuthenticator } from "@aws-amplify/ui-react";
import Navbar from "../components/Navbar";
import Footer from "../components/Footer";
import SellerSubscriptionManager from "../components/Sellers/SellerSubscriptionManager";

const MyProfile = () => {
  const { user } = useAuthenticator();

  return (
    <>
      <Navbar />
      <main className="container min-h-[60vh] px-4 pb-16 pt-32">
        <h1 className="mb-4 text-3xl font-bold text-secondary">My Profile</h1>
        <p className="text-lg text-gray-700">Username: {user?.username}</p>
        <SellerSubscriptionManager />
      </main>
      <Footer />
    </>
  );
};

export default MyProfile;
