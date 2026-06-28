import { Link, useLocation, useNavigate } from "react-router-dom";
import toast from "react-hot-toast";

import { useAuth } from "../context/AuthContext";

const Navbar = () => {
  const { user, logout } = useAuth();

  const navigate = useNavigate();
  const location = useLocation();

  const handleLogout = async () => {
    await logout();

    toast.success("Logged out successfully.");

    navigate("/login");
  };

  const isActive = (path) =>
    location.pathname === path
      ? "text-primary font-semibold"
      : "text-gray-600";

  return (
    <nav className="bg-white shadow-sm border-b">
      <div className="container-app flex items-center justify-between py-4">
        <Link
          to="/dashboard"
          className="text-2xl font-bold text-primary"
        >
          AI Content Generator
        </Link>

        <div className="flex items-center gap-6">
          <Link
            to="/dashboard"
            className={`${isActive(
              "/dashboard"
            )} hover:text-primary transition`}
          >
            Dashboard
          </Link>

          <Link
            to="/profile"
            className={`${isActive(
              "/profile"
            )} hover:text-primary transition`}
          >
            Profile
          </Link>

          <span className="hidden sm:block text-gray-700">
            Hi,{" "}
            <span className="font-semibold">
              {user?.name}
            </span>
          </span>

          <button
            onClick={handleLogout}
            className="btn-danger"
          >
            Logout
          </button>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;