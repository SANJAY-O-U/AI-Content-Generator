import { useNavigate } from "react-router-dom";
import toast from "react-hot-toast";

import Navbar from "../components/Navbar";
import { useAuth } from "../context/AuthContext";

const Profile = () => {
  const { user, logout } = useAuth();
  const navigate = useNavigate();

  const handleLogout = async () => {
    await logout();

    toast.success("Logged out successfully!");

    navigate("/login");
  };

  return (
    <>
      <Navbar />

      <main className="container-app py-8">
        <div className="max-w-2xl mx-auto">
          <div className="card">
            <h1 className="text-3xl font-bold mb-6">
              My Profile
            </h1>

            <div className="space-y-5">
              <div>
                <label className="block text-sm font-semibold text-gray-500 mb-2">
                  Full Name
                </label>

                <div className="input bg-gray-100 cursor-not-allowed">
                  {user?.name || "-"}
                </div>
              </div>

              <div>
                <label className="block text-sm font-semibold text-gray-500 mb-2">
                  Email Address
                </label>

                <div className="input bg-gray-100 cursor-not-allowed">
                  {user?.email || "-"}
                </div>
              </div>

              <div>
                <label className="block text-sm font-semibold text-gray-500 mb-2">
                  User ID
                </label>

                <div className="input bg-gray-100 cursor-not-allowed break-all">
                  {user?._id || user?.id || "-"}
                </div>
              </div>
            </div>

            <div className="mt-8 flex justify-end">
              <button
                onClick={handleLogout}
                className="btn-danger"
              >
                Logout
              </button>
            </div>
          </div>
        </div>
      </main>
    </>
  );
};

export default Profile;