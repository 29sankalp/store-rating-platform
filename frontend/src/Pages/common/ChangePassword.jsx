import { useState } from "react";

import API from "../../api/axios";

import DashboardLayout
from "../../components/layout/DashboardLayout";

import { useAuth }
from "../../context/AuthContext";

function ChangePassword() {

  const { user } = useAuth();

  const [formData, setFormData] = useState({
    oldPassword: "",
    newPassword: "",
  });

  const [loading, setLoading] = useState(false);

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

      const res = await API.put(
        "/auth/update-password",
        formData
      );

      alert(res.data.message);

      setFormData({
        oldPassword: "",
        newPassword: "",
      });

    } catch (error) {

      alert(
        error.response?.data?.message ||
        "Password update failed"
      );

    } finally {

      setLoading(false);

    }
  };

  return (

    <DashboardLayout role={user?.role}>

      <div className="
        min-h-screen
        bg-gray-100
        p-6
      ">

        <h1 className="
          text-4xl
          font-bold
          mb-8
        ">
          Change Password
        </h1>

        <form
          onSubmit={handleSubmit}
          className="
            bg-white
            rounded-2xl
            shadow-md
            p-6
            max-w-lg
            space-y-5
          "
        >

          {/* OLD PASSWORD */}

          <div>

            <label className="block mb-2">
              Old Password
            </label>

            <input
              type="password"
              name="oldPassword"
              value={formData.oldPassword}
              onChange={handleChange}
              className="
                w-full
                border
                p-3
                rounded-xl
              "
              required
            />

          </div>

          {/* NEW PASSWORD */}

          <div>

            <label className="block mb-2">
              New Password
            </label>

            <input
              type="password"
              name="newPassword"
              value={formData.newPassword}
              onChange={handleChange}
              className="
                w-full
                border
                p-3
                rounded-xl
              "
              required
            />

          </div>

          {/* BUTTON */}

          <button
            type="submit"
            disabled={loading}
            className="
              bg-blue-600
              hover:bg-blue-700
              text-white
              px-6
              py-3
              rounded-xl
            "
          >

            {
              loading
                ? "Updating..."
                : "Update Password"
            }

          </button>

        </form>

      </div>

    </DashboardLayout>

  );
}

export default ChangePassword;