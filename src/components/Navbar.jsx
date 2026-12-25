import { useEffect, useRef, useState } from "react";
import { GiSteeringWheel } from "react-icons/gi";
import { AiOutlineClose } from "react-icons/ai";
import { RiMenuUnfoldFill } from "react-icons/ri";
import { FaRegCircleUser } from "react-icons/fa6";
import { Link, useLocation, useNavigate } from "react-router-dom";
import {
  Authenticator,
  ThemeProvider,
  useAuthenticator,
} from "@aws-amplify/ui-react";
import { navigationItems } from "../navigation";

const authTheme = {
  name: "mymotormart-auth-theme",
  tokens: {
    colors: {
      brand: {
        primary: {
          10: { value: "#fff4e8" },
          20: { value: "#ffe8d1" },
          40: { value: "#ffd1a3" },
          60: { value: "#ffac66" },
          80: { value: "#FF7A00" },
          90: { value: "#e66e00" },
          100: { value: "#cc6200" },
        },
      },
      font: {
        primary: { value: "#2E2E2E" },
        secondary: { value: "#4B5563" },
      },
    },
  },
};

const Navbar = () => {
  const [menu, setMenu] = useState(false);
  const [isAuthDialogOpen, setIsAuthDialogOpen] = useState(false);
  const authDialogRef = useRef(null);
  const { authStatus, route, user, signOut } = useAuthenticator();
  const location = useLocation();
  const navigate = useNavigate();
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
    if (location.state?.showAuthDialog) {
      setIsAuthDialogOpen(true);
    }
  }, [location.state]);

  useEffect(() => {
    if (route === "authenticated") {
      setIsAuthDialogOpen(false);
      if (location.state?.redirectTo) {
        navigate(location.state.redirectTo, { replace: true, state: null });
      }
    }
  }, [route, location.state, navigate]);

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

        <div className="hidden md:flex items-center gap-5 font-medium text-lg">
          {navigationItems.map((item) => (
            <div key={item.label} className="py-2">
              <Link
                to={item.path}
                className="hover:text-primary transition duration-200 ease-linear"
              >
                {item.label}
              </Link>
            </div>
          ))}
          {isAuthenticated ? (
            <div className="flex items-center gap-3 text-base">
              <Link
                to="/my-profile"
                className="flex items-center gap-2 transition duration-200 ease-linear hover:text-primary"
              >
                <FaRegCircleUser size={20} aria-hidden="true" />
                <span>{user?.username || "My Profile"}</span>
              </Link>
              <button
                className="border-2 border-primary text-lg px-4 rounded-md hover:bg-primary transition duration-200 ease-linear"
                onClick={signOut}
              >
                Sign Out
              </button>
            </div>
          ) : (
            <button
              type="button"
              onClick={openAuthDialog}
              className="flex items-center gap-2 transition duration-200 ease-linear hover:text-primary"
            >
              <FaRegCircleUser size={20} aria-hidden="true" />
              <span>Guest</span>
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
       md:hidden flex flex-col absolute bg-secondary text-white left-0 top-16 font-semibold text-lg text-center pt-6 pb-4 gap-3 w-3/4 max-h-[80vh] overflow-y-auto rounded-br-xl transition-transform duration-300`}
      >
        {navigationItems.map((item) => (
          <Link
            key={item.label}
            to={item.path}
            onClick={() => setMenu(false)}
            className="hover:text-primary transition duration-200 ease-linear"
          >
            {item.label}
          </Link>
        ))}

        <div className="flex flex-col items-center gap-3">
          {isAuthenticated ? (
            <Link
              to="/my-profile"
              onClick={() => setMenu(false)}
              className="flex items-center gap-2 transition duration-200 ease-linear hover:text-primary"
            >
              <FaRegCircleUser size={20} aria-hidden="true" />
              <span>{user?.username || "My Profile"}</span>
            </Link>
          ) : (
            <button
              type="button"
              onClick={openAuthDialog}
              className="flex items-center gap-2 transition duration-200 ease-linear hover:text-primary"
            >
              <FaRegCircleUser size={20} aria-hidden="true" />
              <span>Guest</span>
            </button>
          )}
          {isAuthenticated && (
            <button
              className="border-2 border-primary py-1 px-4 rounded-md"
              onClick={signOut}
            >
              Sign Out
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
        <div className="authenticator-theme px-4 pb-4">
          <ThemeProvider theme={authTheme}>
            <Authenticator
              initialState="signIn"
              loginMechanisms={["email"]}
              signUpAttributes={["email", "phone_number"]}
            />
          </ThemeProvider>
        </div>
      </dialog>
    </header>
  );
};

export default Navbar;
