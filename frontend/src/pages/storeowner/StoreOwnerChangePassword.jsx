import React, { useState } from "react";
import API from "../../api/axios";
import { useNavigate } from "react-router-dom";
import toast from "react-hot-toast";

const StoreOwnerChangePassword = () => {
  const navigate = useNavigate();

  const [form, setForm] = useState({
    oldPassword: "",
    newPassword: "",
  });
  const [errors, setErrors] = useState({});

  const handleChange = (e) => {
    const { name, value } = e.target;
    setForm({ ...form, [name]: value });
    setErrors((prev) => ({ ...prev, [name]: "" }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    const validation = {};
    if (!form.oldPassword)
      validation.oldPassword = "Current password is required.";
    if (!form.newPassword) validation.newPassword = "New password is required.";
    else if (form.newPassword.length < 8)
      validation.newPassword = "New password must be at least 8 characters.";
    else if (form.newPassword === form.oldPassword)
      validation.newPassword =
        "New password must be different from current password.";

    if (Object.keys(validation).length) {
      setErrors(validation);
      return;
    }

    try {
      await API.patch("/auth/change-password", form);

      toast.success("Password changed successfully");

      localStorage.clear();
      navigate("/auth/login");
    } catch (err) {
      toast.error(err.response?.data?.message || "Error");
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 to-slate-100 flex items-center justify-center px-4 py-8">
      <div className="w-full max-w-md overflow-hidden rounded-xl border border-slate-200 bg-white/95 p-8 shadow-lg">
        <div className="mb-8 text-center">
          <h2 className="text-3xl font-semibold tracking-tight text-slate-900">
            Change Password
          </h2>
        </div>

        <form onSubmit={handleSubmit} className="space-y-5">
          <div>
            <label className="mb-2 block text-sm font-medium text-slate-700">
              Current Password
            </label>
            <input
              type="password"
              name="oldPassword"
              placeholder="Enter your current password"
              value={form.oldPassword}
              onChange={handleChange}
              className={`w-full rounded-xl border px-4 py-3 text-sm text-slate-900 shadow-sm transition focus:border-blue-500 focus:outline-none focus:ring-2 focus:ring-blue-100 ${errors.oldPassword ? "border-red-500" : "border-slate-300"}`}
            />
            {errors.oldPassword && (
              <p className="mt-2 text-sm text-red-600">{errors.oldPassword}</p>
            )}
          </div>

          <div>
            <label className="mb-2 block text-sm font-medium text-slate-700">
              New Password
            </label>
            <input
              type="password"
              name="newPassword"
              placeholder="Enter your new password"
              value={form.newPassword}
              onChange={handleChange}
              className={`w-full rounded-xl border px-4 py-3 text-sm text-slate-900 shadow-sm transition focus:border-blue-500 focus:outline-none focus:ring-2 focus:ring-blue-100 ${errors.newPassword ? "border-red-500" : "border-slate-300"}`}
            />
            <div className="mt-2 text-sm text-slate-500 space-y-1">
              <p>• 8-16 characters</p>
              <p>• Must include at least one uppercase letter</p>
              <p>• Must include at least one special character</p>
            </div>
            {errors.newPassword && (
              <p className="mt-2 text-sm text-red-600">{errors.newPassword}</p>
            )}
          </div>

          <button
            type="submit"
            className="w-full rounded-xl bg-sky-600 px-4 py-3 text-sm font-semibold text-white shadow-lg shadow-sky-500/20 transition hover:bg-sky-700"
          >
            Update Password
          </button>
        </form>
      </div>
    </div>
  );
};

export default StoreOwnerChangePassword;
