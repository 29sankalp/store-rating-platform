import {
  Link,
  useNavigate,
} from "react-router-dom";

import { useAuth }
from "../../context/AuthContext";

function Sidebar() {

  const navigate = useNavigate();

  const { user, logout } = useAuth();

  const handleLogout = () => {

    logout();

    navigate("/login");

  };

  return (

    <div className="
      w-64
      bg-gray-900
      text-white
      min-h-screen
      p-6
    ">

      <h1 className="text-3xl font-bold mb-10">
        Store Rating
      </h1>

      <div className="flex flex-col gap-5">

        {/* ADMIN */}

        {user?.role === "ADMIN" && (
          <>
            <Link to="/admin/dashboard">
              Dashboard
            </Link>

            <Link to="/admin/users">
              Users
            </Link>

            <Link to="/admin/stores">
              Stores
            </Link>

            <Link to="/admin/create-user">
              Create User
            </Link>

            <Link to="/admin/create-store">
              Create Store
            </Link>

            <Link to="/change-password">
  Change Password
</Link>
          </>
        )}

        {/* NORMAL USER */}

        {user?.role ===
          "NORMAL_USER" && (
          <>
            <Link to="/user/stores">
              Stores
            </Link>
          </>
        )}

        {/* STORE OWNER */}

        {user?.role ===
          "STORE_OWNER" && (
          <>
            <Link to="/store-owner/dashboard">
              Dashboard
            </Link>
          </>
        )}

        <button
          onClick={handleLogout}
          className="
            bg-red-500
            mt-10
            py-2
            rounded-lg
          "
        >
          Logout
        </button>

      </div>

    </div>

  );
}

export default Sidebar;