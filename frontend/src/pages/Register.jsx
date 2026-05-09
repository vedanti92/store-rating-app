import React, { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import toast from "react-hot-toast";
import API from "../api/axios";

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

  const handleInputChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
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
        className="fixed inset-0 bg-black/40 pointer-events-none"
        style={{ zIndex: -1 }}
      />
      <div className="relative min-h-screen flex items-center justify-center overflow-hidden">
        <div className="relative w-full max-w-md bg-white p-8 rounded-xl shadow-md z-10">
          <h2 className="text-2xl font-bold text-center mb-6">Register</h2>

          {success && (
            <div className="bg-green-100 text-green-600 p-2 rounded mb-4 text-sm">
              {success}
            </div>
          )}

          {error && (
            <div className="bg-red-100 text-red-600 p-2 rounded mb-4 text-sm">
              {error}
            </div>
          )}

          <form onSubmit={handleSubmit}>
            <div className="mb-3">
              <input
                type="text"
                name="name"
                placeholder="Enter your name"
                value={formData.name}
                onChange={handleInputChange}
                className={`w-full border p-2 rounded focus:outline-none focus:ring-2 focus:ring-blue-400 ${errors.name ? "border-red-500" : "border-gray-300"}`}
              />
              {errors.name && (
                <p className="text-red-600 text-sm mt-1">{errors.name}</p>
              )}
            </div>

            <div className="mb-3">
              <input
                type="email"
                name="email"
                placeholder="Enter your email"
                value={formData.email}
                onChange={handleInputChange}
                className={`w-full border p-2 rounded focus:outline-none focus:ring-2 focus:ring-blue-400 ${errors.email ? "border-red-500" : "border-gray-300"}`}
              />
              {errors.email && (
                <p className="text-red-600 text-sm mt-1">{errors.email}</p>
              )}
            </div>

            <div className="mb-3">
              <input
                type="text"
                name="address"
                placeholder="Enter your address"
                value={formData.address}
                onChange={handleInputChange}
                className={`w-full border p-2 rounded focus:outline-none focus:ring-2 focus:ring-blue-400 ${errors.address ? "border-red-500" : "border-gray-300"}`}
              />
              {errors.address && (
                <p className="text-red-600 text-sm mt-1">{errors.address}</p>
              )}
            </div>

            <div className="mb-3">
              <input
                type="password"
                name="password"
                placeholder="Enter your password"
                value={formData.password}
                onChange={handleInputChange}
                className={`w-full border p-2 rounded focus:outline-none focus:ring-2 focus:ring-blue-400 ${errors.password ? "border-red-500" : "border-gray-300"}`}
              />
              {errors.password && (
                <p className="text-red-600 text-sm mt-1">{errors.password}</p>
              )}
            </div>

            <button
              type="submit"
              className="w-full bg-blue-600 text-white py-2 rounded hover:bg-blue-700 transition"
            >
              Register
            </button>
          </form>
          <p className="text-sm text-center mt-4">
            Already have an account?{" "}
            <Link to="/auth/login" className="text-blue-600 hover:underline">
              Login
            </Link>
          </p>
        </div>
      </div>
    </>
  );
};

export default Register;
