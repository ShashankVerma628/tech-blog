import "../styles/navigation.css";
import Logo from "./Logo";
import Navbar from "./Navbar";
import { Link } from "react-router-dom";

import { useAppContext } from "../context/appContext";

const Navigation = () => {
  const { user, logOutUser } = useAppContext();
  return (
    <header className="site-header">
      <div className="container">
        <Logo />
        <Navbar />
        {user ? (
          <button type="button" className="header-action" onClick={logOutUser}>
            Log out
          </button>
        ) : (
          <Link to="/login" className="header-action">
            Log in
          </Link>
        )}
      </div>
    </header>
  );
};

export default Navigation;
