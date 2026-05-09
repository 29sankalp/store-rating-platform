import { useEffect, useState } from "react";
import API from "../../api/axios";
import DashboardLayout from "../../components/layout/DashboardLayout";

function AdminDashboard() {

  const [stats, setStats] = useState({
    totalUsers: 0,
    totalStores: 0,
    totalRatings: 0,
  });

  const [loading, setLoading] = useState(true);



  const fetchDashboardStats = async () => {

    try {

      const res = await API.get("/admin/stats");

      setStats(res.data.stats);

    } catch (error) {

      console.log(error);

      alert(
        error.response?.data?.message ||
        "Failed to load dashboard"
      );

    } finally {

      setLoading(false);

    }
  };

  useEffect(() => {
    fetchDashboardStats();
  }, []);


  if (loading) {
    return (
      <div className="
        h-screen
        flex
        items-center
        justify-center
        text-3xl
        font-bold
      ">
        Loading...
      </div>
    );
  }

  return (

    <DashboardLayout role="ADMIN">

      <div className="w-full">

        {/* HEADER */}

        <div className="mb-10">

          <h1 className="
            text-4xl
            font-extrabold
            text-gray-900
          ">
            Admin Dashboard
          </h1>

          <p className="
            text-gray-500
            mt-2
          ">
            Manage users, stores and ratings
          </p>

        </div>

        {/* STATS CARDS */}

        <div className="
          grid
          grid-cols-1
          sm:grid-cols-2
          xl:grid-cols-3
          gap-8
        ">

          {/* USERS */}

          <div className="
            bg-white
            rounded-3xl
            shadow-md
            border
            border-gray-100
            p-8
            hover:shadow-xl
            transition
          ">

            <p className="
              text-lg
              font-semibold
              text-gray-500
            ">
              Total Users
            </p>

            <h2 className="
              text-6xl
              font-extrabold
              text-blue-600
              mt-6
            ">
              {stats.totalUsers}
            </h2>

          </div>

          {/* STORES */}

          <div className="
            bg-white
            rounded-3xl
            shadow-md
            border
            border-gray-100
            p-8
            hover:shadow-xl
            transition
          ">

            <p className="
              text-lg
              font-semibold
              text-gray-500
            ">
              Total Stores
            </p>

            <h2 className="
              text-6xl
              font-extrabold
              text-green-600
              mt-6
            ">
              {stats.totalStores}
            </h2>

          </div>

          {/* RATINGS */}

          <div className="
            bg-white
            rounded-3xl
            shadow-md
            border
            border-gray-100
            p-8
            hover:shadow-xl
            transition
          ">

            <p className="
              text-lg
              font-semibold
              text-gray-500
            ">
              Total Ratings
            </p>

            <h2 className="
              text-6xl
              font-extrabold
              text-purple-600
              mt-6
            ">
              {stats.totalRatings}
            </h2>

          </div>

        </div>

      </div>

    </DashboardLayout>

  );
}

export default AdminDashboard;