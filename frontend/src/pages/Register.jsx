import React, { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import toast from "react-hot-toast";
import API from "../api/axios";
import { FaEye, FaEyeSlash } from "react-icons/fa";

const Register = () => {
  const navigate = useNavigate();

  const [formData, setFormData] = useState({
    name: "",
    email: "",
    address: "",
    password: "",
  });

  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");
  const [errors, setErrors] = useState({});
  const [showPassword, setShowPassword] = useState(false);

  const handleInputChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const togglePasswordVisibility = () => {
    setShowPassword(!showPassword);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");
    setSuccess("");
    setErrors({});

    const { name, email, address, password } = formData;
    const validation = {};

    if (!name) validation.name = "Name is required.";
    else if (name.length < 20 || name.length > 60)
      validation.name = "Name must be between 20 and 60 characters.";
    if (!email) validation.email = "Email is required.";
    else if (!/^[\w-.]+@([\w-]+\.)+[\w-]{2,4}$/.test(email))
      validation.email = "Please enter a valid email address.";
    if (!address) validation.address = "Address is required.";
    else if (address.length > 400)
      validation.address = "Address cannot exceed 400 characters.";
    if (!password) validation.password = "Password is required.";
    else if (!/^(?=.*[A-Z])(?=.*[^A-Za-z0-9]).{8,16}$/.test(password))
      validation.password =
        "Password must be 8-16 characters and include at least one uppercase letter and one special character.";

    if (Object.keys(validation).length) {
      setErrors(validation);
      toast.error("Please fix the errors and try again.");
      return;
    }

    try {
      const res = await API.post("/auth/register", formData);

      setSuccess(res.data.message || "Registration successful");
      toast.success("Registration successful. Redirecting to login...");

      setTimeout(() => {
        navigate("/auth/login");
      }, 1500);
    } catch (error) {
      const message = error.response?.data?.message || "Registration failed";
      setError(message);
      toast.error(message);
    }
  };

  return (
    <>
      <div
        className="fixed inset-0 bg-center bg-cover bg-no-repeat"
        style={{
          backgroundImage: "url(/background.jpeg)",
          zIndex: -1,
        }}
      />
      <div
        className="fixed inset-0 bg-slate-950/60 pointer-events-none"
        style={{ zIndex: -1 }}
      />
      <div className="relative min-h-screen flex items-center justify-center px-4 py-8">
        <div className="relative w-full max-w-md overflow-hidden rounded-[15px] border border-white/20 bg-white/90 p-8 shadow-2xl shadow-slate-950/20 backdrop-blur-md z-10">
          <div className="mb-8 text-center">
            <h2 className="mt-3 text-3xl font-semibold tracking-tight text-slate-900">
              Register
            </h2>
          </div>

          {success && (
            <div className="rounded-xl border border-emerald-200 bg-emerald-50 p-3 text-sm text-emerald-700 mb-5">
              {success}
            </div>
          )}

          {error && (
            <div className="rounded-xl border border-red-200 bg-red-50 p-3 text-sm text-red-600 mb-5">
              {error}
            </div>
          )}

          <form onSubmit={handleSubmit} className="space-y-5">
            <div>
              <label className="mb-2 block text-sm font-medium text-slate-700">
                Full name
              </label>
              <input
                type="text"
                name="name"
                placeholder="Jane Doe"
                value={formData.name}
                onChange={handleInputChange}
                className={`w-full rounded-xl border px-4 py-3 text-sm text-slate-900 shadow-sm transition duration-150 focus:border-blue-500 focus:outline-none focus:ring-2 focus:ring-blue-100 ${errors.name ? "border-red-500" : "border-slate-300"}`}
              />
              {errors.name && (
                <p className="mt-2 text-sm text-red-600">{errors.name}</p>
              )}
              <div className="mt-2 text-sm text-slate-500 space-y-1">
                <p>• 20-60 characters</p>
              </div>
            </div>

            <div>
              <label className="mb-2 block text-sm font-medium text-slate-700">
                Email
              </label>
              <input
                type="email"
                name="email"
                placeholder="name@example.com"
                value={formData.email}
                onChange={handleInputChange}
                className={`w-full rounded-xl border px-4 py-3 text-sm text-slate-900 shadow-sm transition duration-150 focus:border-blue-500 focus:outline-none focus:ring-2 focus:ring-blue-100 ${errors.email ? "border-red-500" : "border-slate-300"}`}
              />
              {errors.email && (
                <p className="mt-2 text-sm text-red-600">{errors.email}</p>
              )}
            </div>

            <div>
              <label className="mb-2 block text-sm font-medium text-slate-700">
                Address
              </label>
              <input
                type="text"
                name="address"
                placeholder="123 Main St"
                value={formData.address}
                onChange={handleInputChange}
                className={`w-full rounded-xl border px-4 py-3 text-sm text-slate-900 shadow-sm transition duration-150 focus:border-blue-500 focus:outline-none focus:ring-2 focus:ring-blue-100 ${errors.address ? "border-red-500" : "border-slate-300"}`}
              />
              {errors.address && (
                <p className="mt-2 text-sm text-red-600">{errors.address}</p>
              )}
            </div>

            <div>
              <label className="mb-2 block text-sm font-medium text-slate-700">
                Password
              </label>
              <div className="relative">
                <input
                  type={showPassword ? "text" : "password"}
                  name="password"
                  placeholder="Create a strong password"
                  value={formData.password}
                  onChange={handleInputChange}
                  className={`w-full rounded-xl border px-4 py-3 pr-12 text-sm text-slate-900 shadow-sm transition duration-150 focus:border-blue-500 focus:outline-none focus:ring-2 focus:ring-blue-100 ${errors.password ? "border-red-500" : "border-slate-300"}`}
                />
                <button
                  type="button"
                  onClick={togglePasswordVisibility}
                  className="absolute right-4 top-1/2 -translate-y-1/2 text-slate-500 hover:text-slate-700"
                >
                  {showPassword ? <FaEyeSlash size={18} /> : <FaEye size={18} />}
                </button>
              </div>
              {errors.password && (
                <p className="mt-2 text-sm text-red-600">{errors.password}</p>
              )}
              <div className="mt-2 text-sm text-slate-500 space-y-1">
                <p>• 8-16 characters</p>
                <p>• Must include at least one uppercase letter</p>
                <p>• Must include at least one special character</p>
              </div>
            </div>

            <button
              type="submit"
              className="w-full rounded-xl bg-sky-600 px-4 py-3 text-sm font-semibold text-white shadow-lg shadow-sky-500/20 transition hover:bg-sky-700"
            >
              Register
            </button>
          </form>

          <p className="mt-6 text-center text-sm text-slate-500">
            Already have an account?{" "}
            <Link
              to="/auth/login"
              className="font-medium text-sky-600 transition hover:text-sky-700"
            >
              Login
            </Link>
          </p>
        </div>
      </div>
    </>
  );
};

export default Register;
