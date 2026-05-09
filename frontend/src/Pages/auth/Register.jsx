import { useState } from "react";
import API from "../../api/axios";
import { useNavigate, Link } from "react-router-dom";

function Register() {
  const navigate = useNavigate();

  const [formData, setFormData] = useState({
    name: "",
    email: "",
    password: "",
    address: "",
  });

  const [errors, setErrors] = useState({});
  const [loading, setLoading] = useState(false);

  const inputClass =
    "w-full rounded-xl border border-gray-300 px-4 py-3 text-gray-800 outline-none transition focus:border-green-500 focus:ring-2 focus:ring-green-100";

  const errorClass = "mt-1 text-sm text-red-500";
  const hintClass = "mt-1 text-xs text-gray-500";

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });

    setErrors({
      ...errors,
      [e.target.name]: "",
    });
  };

  const validateForm = () => {
    const newErrors = {};

    if (
      formData.name.trim().length < 20 ||
      formData.name.trim().length > 60
    ) {
      newErrors.name =
        "Name must be between 20 and 60 characters";
    }

    const emailRegex =
      /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    if (!emailRegex.test(formData.email)) {
      newErrors.email = "Enter a valid email address";
    }

    if (formData.address.trim().length > 400) {
      newErrors.address =
        "Address must be maximum 400 characters";
    }

    const passwordRegex =
      /^(?=.*[A-Z])(?=.*[!@#$%^&*])[A-Za-z\d!@#$%^&*]{8,16}$/;

    if (!passwordRegex.test(formData.password)) {
      newErrors.password =
        "Password must be 8-16 characters with uppercase and special character";
    }

    setErrors(newErrors);

    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!validateForm()) {
      return;
    }

    try {
      setLoading(true);

      const res = await API.post(
        "/auth/register",
        formData
      );

      alert(res.data.message);

      navigate("/login");
    } catch (error) {
      alert(
        error.response?.data?.message ||
          "Registration failed"
      );
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-100 via-white to-green-50 px-4 py-10 flex items-center justify-center">
      <div className="w-full max-w-lg">
        <div className="mb-5 text-center">
          <h1 className="text-4xl font-extrabold text-gray-900">
            Store Rating
          </h1>

          <p className="mt-2 text-gray-500">
            Create your account to rate stores
          </p>
        </div>

        <div className="bg-white rounded-3xl shadow-xl border border-gray-100 p-8 md:p-10">
          <h2 className="text-3xl font-bold text-gray-900 text-center">
            Register
          </h2>

          <p className="text-center text-gray-500 mt-2 mb-2">
            Fill your details below
          </p>

          <form
            onSubmit={handleSubmit}
            className="space-y-5"
          >
            <div>
              <label className="block mb-2 text-sm font-semibold text-gray-700">
                Full Name
              </label>

              <input
                type="text"
                name="name"
                placeholder="Enter full name"
                value={formData.name}
                onChange={handleChange}
                className={inputClass}
                required
              />

              <p className={hintClass}>
                Name must be 20-60 characters
              </p>

              {errors.name && (
                <p className={errorClass}>
                  {errors.name}
                </p>
              )}
            </div>

            <div>
              <label className="block mb-2 text-sm font-semibold text-gray-700">
                Email Address
              </label>

              <input
                type="email"
                name="email"
                placeholder="example@email.com"
                value={formData.email}
                onChange={handleChange}
                className={inputClass}
                required
              />

              {errors.email && (
                <p className={errorClass}>
                  {errors.email}
                </p>
              )}
            </div>

            <div>
              <label className="block mb-2 text-sm font-semibold text-gray-700">
                Address
              </label>

              <textarea
                maxLength={400}
                name="address"
                placeholder="Enter your address"
                value={formData.address}
                onChange={handleChange}
                className={`${inputClass} min-h-24 resize-none`}
                required
              />

              <div className="flex justify-between mt-1">
                <p className={hintClass}>
                  Maximum 400 characters
                </p>

                <p className={hintClass}>
                  {formData.address.length}/400
                </p>
              </div>

              {errors.address && (
                <p className={errorClass}>
                  {errors.address}
                </p>
              )}
            </div>

            <div>
              <label className="block mb-2 text-sm font-semibold text-gray-700">
                Password
              </label>

              <input
                type="password"
                name="password"
                placeholder="Enter password"
                value={formData.password}
                onChange={handleChange}
                className={inputClass}
                required
              />

              <p className={hintClass}>
                8-16 characters, one uppercase letter, one special character
              </p>

              {errors.password && (
                <p className={errorClass}>
                  {errors.password}
                </p>
              )}
            </div>

            <button
              type="submit"
              disabled={loading}
              className="w-full rounded-xl bg-green-600 px-4 py-3.5 font-semibold text-white shadow-md transition hover:bg-green-700 disabled:bg-gray-400 disabled:cursor-not-allowed"
            >
              {loading ? "Registering..." : "Create Account"}
            </button>
          </form>

          <p className="text-center text-gray-600 mt-8">
            Already have an account?

            <Link
              to="/login"
              className="text-green-700 font-semibold ml-2 hover:underline"
            >
              Login
            </Link>
          </p>
        </div>
      </div>
    </div>
  );
}

export default Register;