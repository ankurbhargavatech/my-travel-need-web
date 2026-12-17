import { useEffect, useRef, useState } from "react";
import { GiSteeringWheel } from "react-icons/gi";
import { AiOutlineClose } from "react-icons/ai";
import { RiMenuUnfoldFill } from "react-icons/ri";
import { Link } from "react-router-dom";
import { Authenticator, useAuthenticator } from "@aws-amplify/ui-react";

const Navbar = () => {
  const [menu, setMenu] = useState(false);
  const [isAuthDialogOpen, setIsAuthDialogOpen] = useState(false);
  const authDialogRef = useRef(null);
  const { authStatus, route, user, signOut } = useAuthenticator();
  const isAuthenticated = authStatus === "authenticated";

  useEffect(() => {
    const dialog = authDialogRef.current;

    if (isAuthDialogOpen && dialog && !dialog.open) {
      dialog.showModal();
    } else if (!isAuthDialogOpen && dialog?.open) {
      dialog.close();
    }
  }, [isAuthDialogOpen]);

  useEffect(() => {
    if (route === "authenticated") {
      setIsAuthDialogOpen(false);
    }
  }, [route]);

  const handleChange = () => {
    setMenu(!menu);
  };

  const openAuthDialog = () => {
    setMenu(false);
    setIsAuthDialogOpen(true);
  };

  return (
    <header className=" fixed w-full z-10 bg-secondary text-white py-4">
      {/* desktop navigation section  */}
      <nav className=" container flex justify-between items-center">
        <div className=" flex items-center gap-2">
          <GiSteeringWheel size={35} className=" text-primary" />
          <Link to="/" className=" font-bold text-2xl">
            MyMotorMart
          </Link>
        </div>

        <div className=" hidden md:flex items-center gap-8 font-medium text-xl">
          <Link
            to="/"
            className=" hover:text-primary transition duration-200 ease-linear"
          >
            Home
          </Link>
          <Link
            to="/cars"
            className=" hover:text-primary transition duration-200 ease-linear"
          >
            Our Cars
          </Link>
          <Link
            to="/services"
            className=" hover:text-primary transition duration-200 ease-linear"
          >
            Services
          </Link>
          {isAuthenticated && (
            <Link
              to="/sellers"
              className=" hover:text-primary transition duration-200 ease-linear"
            >
              Sellers
            </Link>
          )}
          <Link
            to="/newsandevents"
            className=" hover:text-primary transition duration-200 ease-linear"
          >
            News And Events
          </Link>
          <Link
            to="/about"
            className=" hover:text-primary transition duration-200 ease-linear"
          >
            About Us
          </Link>
          {isAuthenticated ? (
            <div className="flex items-center gap-3 text-base">
              <span>Welcome, {user?.username}</span>
              <button
                className="border-2 border-primary text-lg px-4 rounded-md hover:bg-primary transition duration-200 ease-linear"
                onClick={signOut}
              >
                Sign Out
              </button>
            </div>
          ) : (
            <button
              className="hidden lg:flex border-2 border-primary text-lg px-4 rounded-md hover:bg-primary transition duration-200 ease-linear"
              onClick={openAuthDialog}
            >
              Sign In
            </button>
          )}
        </div>

        <div className=" md:hidden flex items-center">
          {menu ? (
            <AiOutlineClose size={25} onClick={handleChange} />
          ) : (
            <RiMenuUnfoldFill size={25} onClick={handleChange} />
          )}
        </div>
      </nav>

      {/* responsive section  */}
      <div
        className={`${menu ? "translate-x-0" : "-translate-x-full"}
       md:hidden flex flex-col absolute bg-secondary text-white left-0 top-16 font-semibold text-2xl text-center pt-8 pb-4 gap-8 w-3/4 h-fit rounded-br-xl transition-transform duration-300`}
      >
        <Link
          to="/"
          className=" hover:text-primary transition duration-200 ease-linear"
        >
          Home
        </Link>
        <Link
          to="/about"
          className=" hover:text-primary transition duration-200 ease-linear"
        >
          About Us
        </Link>
        <Link
          to="/cars"
          className=" hover:text-primary transition duration-200 ease-linear"
        >
          Our Cars
        </Link>
        <Link
          to="/services"
          className=" hover:text-primary transition duration-200 ease-linear"
        >
          Services
        </Link>
        {isAuthenticated && (
          <Link
            to="/sellers"
            className=" hover:text-primary transition duration-200 ease-linear"
          >
            Sellers
          </Link>
        )}
        <Link
          to="/newsandevents"
          className=" hover:text-primary transition duration-200 ease-linear"
        >
          News And Events
        </Link>

        <div>
          {isAuthenticated ? (
            <button
              className="border-2 border-primary py-1 px-4 rounded-md"
              onClick={signOut}
            >
              Sign Out
            </button>
          ) : (
            <button
              className="border-2 border-primary py-1 px-4 rounded-md"
              onClick={openAuthDialog}
            >
              Sign In
            </button>
          )}
        </div>
      </div>

      <dialog
        ref={authDialogRef}
        onClose={() => setIsAuthDialogOpen(false)}
        onClick={(event) => {
          if (event.target === event.currentTarget) {
            setIsAuthDialogOpen(false);
          }
        }}
        aria-label="Sign in"
        className="w-[min(94vw,32rem)] max-h-[90vh] overflow-y-auto rounded-xl border-0 bg-white p-0 shadow-2xl backdrop:bg-black/60"
      >
        <div className="flex justify-end p-2">
          <button
            type="button"
            autoFocus
            aria-label="Close sign-in dialog"
            onClick={() => setIsAuthDialogOpen(false)}
            className="rounded px-3 py-1 text-2xl text-gray-700 hover:bg-gray-100"
          >
            &times;
          </button>
        </div>
        <div className="px-4 pb-4">
          <Authenticator
            loginMechanisms={[ "email"]}
            signUpAttributes={["email", "phone_number"]}
          />
        </div>
      </dialog>
    </header>
  );
};

export default Navbar;
