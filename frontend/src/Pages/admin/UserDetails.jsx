import { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import API from "../../api/axios";
import DashboardLayout from "../../components/layout/DashboardLayout";

function UserDetails() {
  const { id } = useParams();

  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);

  const fetchUserDetails = async () => {
    try {
      const res = await API.get(`/admin/users/${id}`);
      setUser(res.data.user);
    } catch (error) {
      alert(error.response?.data?.message || "Failed to load user");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchUserDetails();
  }, [id]);

  if (loading) {
    return (
      <DashboardLayout role="ADMIN">
        <div className="p-6 text-2xl font-bold">Loading...</div>
      </DashboardLayout>
    );
  }

  if (!user) {
    return (
      <DashboardLayout role="ADMIN">
        <div className="p-6 text-2xl font-bold">User not found</div>
      </DashboardLayout>
    );
  }

  return (
    <DashboardLayout role="ADMIN">
      <div className="min-h-screen bg-gray-100 p-6">
        <h1 className="text-4xl font-bold mb-6">User Details</h1>

        <div className="bg-white rounded-2xl shadow-lg p-6 max-w-2xl space-y-4">
          <p>
            <strong>Name:</strong> {user.name}
          </p>

          <p>
            <strong>Email:</strong> {user.email}
          </p>

          <p>
            <strong>Address:</strong> {user.address}
          </p>

          <p>
            <strong>Role:</strong> {user.role}
          </p>

          {user.role === "STORE_OWNER" && (
            <p>
              <strong>Store Rating:</strong>{" "}
              {user.storeRating || "No Ratings"}
            </p>
          )}
        </div>
      </div>
    </DashboardLayout>
  );
}

export default UserDetails;