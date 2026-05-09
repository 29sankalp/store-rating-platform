import {
  Link,
  useLocation,
  useNavigate,
} from "react-router-dom";

const DashboardLayout = ({
  children,
  role,
}) => {

  const navigate = useNavigate();

  const location = useLocation();

  const logoutHandler = () => {

    localStorage.removeItem("token");

    localStorage.removeItem("user");

    navigate("/login");

  };



  const getLinkClass = (path) => {

    const isActive =
      location.pathname === path;

    return `
      flex
      items-center
      px-4
      py-3
      rounded-2xl
      transition-all
      duration-200
      font-medium
      ${
        isActive
          ? "bg-blue-600 text-white shadow-lg"
          : "text-gray-300 hover:bg-white/10 hover:text-white"
      }
    `;
  };

  return (

    <div className="min-h-screen flex bg-[#F4F7FB]">

      {/* SIDEBAR */}

      <aside className="
        w-72
        bg-[#0B1120]
        border-r
        border-gray-800
        text-white
        p-6
        flex
        flex-col
        shadow-2xl
      ">

        {/* LOGO */}

        <div className="mb-12">

          <h1 className="
            text-3xl
            font-black
            tracking-tight
          ">
            Store Rating
          </h1>

          <p className="
            text-gray-400
            text-sm
            mt-2
          ">
            Dashboard Panel
          </p>

        </div>

        {/* NAVIGATION */}

        <nav className="
          flex
          flex-col
          gap-3
          flex-1
        ">

          {/* ADMIN */}

          {role === "ADMIN" && (
            <>

              <Link
                to="/admin/dashboard"
                className={getLinkClass(
                  "/admin/dashboard"
                )}
              >
                Dashboard
              </Link>

              <Link
                to="/admin/users"
                className={getLinkClass(
                  "/admin/users"
                )}
              >
                Users
              </Link>

              <Link
                to="/admin/stores"
                className={getLinkClass(
                  "/admin/stores"
                )}
              >
                Stores
              </Link>

              <Link
                to="/admin/create-user"
                className={getLinkClass(
                  "/admin/create-user"
                )}
              >
                Create User
              </Link>

              <Link
                to="/admin/create-store"
                className={getLinkClass(
                  "/admin/create-store"
                )}
              >
                Create Store
              </Link>

            </>
          )}

          {/* NORMAL USER */}

          {role === "NORMAL_USER" && (
            <>

              <Link
                to="/user/dashboard"
                className={getLinkClass(
                  "/user/dashboard"
                )}
              >
                Dashboard
              </Link>

              <Link
                to="/user/stores"
                className={getLinkClass(
                  "/user/stores"
                )}
              >
                Stores
              </Link>

            </>
          )}

          {/* STORE OWNER */}

          {role === "STORE_OWNER" && (
            <>

              <Link
                to="/store-owner/dashboard"
                className={getLinkClass(
                  "/store-owner/dashboard"
                )}
              >
                Dashboard
              </Link>

            </>
          )}

          {/* COMMON */}

          <Link
            to="/change-password"
            className={getLinkClass(
              "/change-password"
            )}
          >
            Change Password
          </Link>

        </nav>

        {/* LOGOUT */}

        <button
          onClick={logoutHandler}
          className="
            w-full
            bg-red-500
            hover:bg-red-600
            py-3
            rounded-2xl
            font-semibold
            transition
            shadow-lg
          "
        >
          Logout
        </button>

      </aside>

      {/* MAIN CONTENT */}

      <main className="
        flex-1
        overflow-y-auto
        p-8
      ">

        <div className="
          max-w-7xl
          mx-auto
        ">

          {children}

        </div>

      </main>

    </div>

  );
};

export default DashboardLayout;