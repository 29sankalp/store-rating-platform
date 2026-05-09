import { Link } from "react-router-dom";
import DashboardLayout from "../../components/layout/DashboardLayout";

function UserDashboard() {
  return (
    <DashboardLayout role="NORMAL_USER">
      <div className="p-6">
        <h1 className="text-4xl font-bold mb-4">
          User Dashboard
        </h1>

        <p className="text-gray-600 mb-8">
          Welcome to Store Rating Platform. You can view stores, search by name/address, submit ratings, and update your ratings.
        </p>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div className="bg-white rounded-2xl shadow-md p-6">
            <h2 className="text-2xl font-bold mb-3">
              Browse Stores
            </h2>

            <p className="text-gray-600 mb-5">
              View all registered stores and rate them from 1 to 5.
            </p>

            <Link
              to="/user/stores"
              className="inline-block bg-blue-600 hover:bg-blue-700 text-white px-5 py-3 rounded-xl"
            >
              Go to Stores
            </Link>
          </div>

          <div className="bg-white rounded-2xl shadow-md p-6">
            <h2 className="text-2xl font-bold mb-3">
              Change Password
            </h2>

            <p className="text-gray-600 mb-5">
              Update your password securely after login.
            </p>

            <Link
              to="/change-password"
              className="inline-block bg-green-600 hover:bg-green-700 text-white px-5 py-3 rounded-xl"
            >
              Change Password
            </Link>
          </div>
        </div>
      </div>
    </DashboardLayout>
  );
}

export default UserDashboard;