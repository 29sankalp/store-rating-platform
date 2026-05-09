import { useAuth }
from "../../context/AuthContext";

function Navbar() {

  const { user } = useAuth();

  return (

    <div className="
      bg-white
      shadow-md
      px-6
      py-4
      flex
      justify-between
      items-center
    ">

      <h1 className="text-2xl font-bold">
        Store Rating Platform
      </h1>

      <div className="flex items-center gap-4">

        <div className="text-right">

          <h2 className="font-bold">
            {user?.name}
          </h2>

          <p className="text-sm text-gray-500">
            {user?.role}
          </p>

        </div>

      </div>

    </div>

  );
}

export default Navbar;