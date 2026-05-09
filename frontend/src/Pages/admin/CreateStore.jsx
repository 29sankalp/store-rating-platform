import { useEffect, useState } from "react";
import API from "../../api/axios";
import DashboardLayout from "../../components/layout/DashboardLayout";

function CreateStore() {
  const [owners, setOwners] = useState([]);

  const [formData, setFormData] = useState({
    name: "",
    email: "",
    address: "",
    ownerId: "",
  });

  const [loading, setLoading] = useState(false);

  const fetchOwners = async () => {
    try {
      const res = await API.get("/admin/users?role=STORE_OWNER&limit=100");
      setOwners(res.data.users);
    } catch (error) {
      console.log(error);
    }
  };

  useEffect(() => {
    fetchOwners();
  }, []);

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      setLoading(true);

      const res = await API.post("/admin/create-store", {
        name: formData.name,
        email: formData.email,
        address: formData.address,
        ownerId: Number(formData.ownerId),
      });

      alert(res.data.message);

      setFormData({
        name: "",
        email: "",
        address: "",
        ownerId: "",
      });
    } catch (error) {
      alert(error.response?.data?.message || "Failed to create store");
    } finally {
      setLoading(false);
    }
  };

  return (
    <DashboardLayout role="ADMIN">
      <div className="min-h-screen bg-gray-100 p-6">
        <h1 className="text-4xl font-bold mb-6">Create Store</h1>

        <form
          onSubmit={handleSubmit}
          className="bg-white rounded-2xl shadow-lg p-6 max-w-xl space-y-4"
        >
          <input
            type="text"
            name="name"
            placeholder="Store name"
            value={formData.name}
            onChange={handleChange}
            className="border p-3 rounded-lg w-full"
            required
          />

          <input
            type="email"
            name="email"
            placeholder="Store email"
            value={formData.email}
            onChange={handleChange}
            className="border p-3 rounded-lg w-full"
            required
          />

          <textarea
            name="address"
            placeholder="Store address"
            value={formData.address}
            onChange={handleChange}
            className="border p-3 rounded-lg w-full"
            required
          />

          <select
            name="ownerId"
            value={formData.ownerId}
            onChange={handleChange}
            className="border p-3 rounded-lg w-full"
            required
          >
            <option value="">Select Store Owner</option>

            {owners.map((owner) => (
              <option key={owner.id} value={owner.id}>
                {owner.name} - {owner.email}
              </option>
            ))}
          </select>

          <button
            type="submit"
            disabled={loading}
            className="bg-green-600 text-white px-6 py-3 rounded-lg hover:bg-green-700"
          >
            {loading ? "Creating..." : "Create Store"}
          </button>
        </form>
      </div>
    </DashboardLayout>
  );
}

export default CreateStore;