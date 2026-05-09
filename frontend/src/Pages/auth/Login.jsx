import { useState } from "react";

import API from "../../api/axios";

import {
  useNavigate,
  Link,
} from "react-router-dom";

import { useAuth }
from "../../context/AuthContext";

function Login() {

  const navigate = useNavigate();

  const { login } = useAuth();

  const [formData, setFormData] = useState({
    email: "",
    password: "",
  });

  const [loading, setLoading] = useState(false);

  const handleChange = (e) => {

    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });

  };

  // =========================
  // HANDLE LOGIN
  // =========================

  const handleSubmit = async (e) => {

    e.preventDefault();

    try {

      setLoading(true);

      const res = await API.post(
        "/auth/login",
        formData
      );

      // =========================
      // SAVE USER USING CONTEXT
      // =========================

      login(
        res.data.token,
        res.data.user
      );

      const role = res.data.user.role;

      // =========================
      // ROLE BASED REDIRECT
      // =========================

      if (role === "ADMIN") {

        navigate("/admin/dashboard");

      }

      else if (
        role === "NORMAL_USER"
      ) {

        navigate("/user/stores");

      }

      else if (
        role === "STORE_OWNER"
      ) {

        navigate(
          "/store-owner/dashboard"
        );

      }

    } catch (error) {

      console.log(error);

      alert(
        error.response?.data?.message ||
        "Login failed"
      );

    } finally {

      setLoading(false);

    }
  };

  

  return (

  <div className="
    min-h-screen
    flex
    items-center
    justify-center
    bg-gradient-to-br
    from-blue-50
    via-white
    to-gray-100
    px-4
    py-10
  ">

    <div className="w-full max-w-md">

      {/* LOGO / TITLE */}

      <div className="text-center mb-8">

        <h1 className="
          text-5xl
          font-extrabold
          text-gray-900
          tracking-tight
        ">
          Store Rating
        </h1>

        <p className="
          text-gray-500
          mt-3
          text-lg
        ">
          Welcome back 
        </p>

      </div>

      {/* CARD */}

      <div className="
        bg-white
        rounded-3xl
        shadow-2xl
        border
        border-gray-100
        p-8
        md:p-10
      ">

        {/* HEADING */}

        <div className="mb-8 text-center">

          <h2 className="
            text-3xl
            font-bold
            text-gray-900
          ">
            Login
          </h2>

          <p className="
            text-gray-500
            mt-2
          ">
            Enter your credentials to continue
          </p>

        </div>

        {/* FORM */}

        <form
          onSubmit={handleSubmit}
          className="space-y-6"
        >

          {/* EMAIL */}

          <div>

            <label className="
              block
              text-sm
              font-semibold
              text-gray-700
              mb-2
            ">
              Email Address
            </label>

            <input
              type="email"
              name="email"
              placeholder="example@email.com"
              value={formData.email}
              onChange={handleChange}
              className="
                w-full
                rounded-xl
                border
                border-gray-300
                bg-gray-50
                px-4
                py-3.5
                text-gray-800
                outline-none
                transition
                focus:border-blue-500
                focus:bg-white
                focus:ring-4
                focus:ring-blue-100
              "
              required
            />
            

          </div>

          {/* PASSWORD */}

          <div>

            <label className="
              block
              text-sm
              font-semibold
              text-gray-700
              mb-2
            ">
              Password
            </label>

            <input
              type="password"
              name="password"
              placeholder="Enter password"
              value={formData.password}
              onChange={handleChange}
              className="
                w-full
                rounded-xl
                border
                border-gray-300
                bg-gray-50
                px-4
                py-3.5
                text-gray-800
                outline-none
                transition
                focus:border-blue-500
                focus:bg-white
                focus:ring-4
                focus:ring-blue-100
              "
              required
            />

          </div>

          {/* BUTTON */}

          <button
            type="submit"
            disabled={loading}
            className="
              w-full
              rounded-xl
              bg-blue-600
              hover:bg-blue-700
              text-white
              py-3.5
              font-semibold
              text-lg
              shadow-lg
              transition
              duration-200
              disabled:bg-gray-400
              disabled:cursor-not-allowed
            "
          >

            {
              loading
                ? "Logging in..."
                : "Login"
            }

          </button>

        </form>

        {/* FOOTER */}

        <p className="
          text-center
          text-gray-600
          mt-8
        ">

          Don&apos;t have an account?

          <Link
            to="/register"
            className="
              ml-2
              font-semibold
              text-blue-600
              hover:text-blue-700
              hover:underline
            "
          >
            Register
          </Link>

        </p>

      </div>

    </div>

  </div>

);
}

export default Login;