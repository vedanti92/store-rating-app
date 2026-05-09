import React, { useState } from "react";
import API from "../../api/axios";
import { useNavigate } from "react-router-dom";
import toast from "react-hot-toast";
import { FaEye, FaEyeSlash } from "react-icons/fa";

const StoreOwnerChangePassword = () => {
  const navigate = useNavigate();

  const [form, setForm] = useState({
    oldPassword: "",
    newPassword: "",
  });
  const [errors, setErrors] = useState({});
  const [showOldPassword, setShowOldPassword] = useState(false);
  const [showNewPassword, setShowNewPassword] = useState(false);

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
            <div className="relative">
              <input
                type={showOldPassword ? "text" : "password"}
                name="oldPassword"
                placeholder="Enter your current password"
                value={form.oldPassword}
                onChange={handleChange}
                className={`w-full rounded-xl border px-4 py-3 pr-12 text-sm text-slate-900 shadow-sm transition focus:border-blue-500 focus:outline-none focus:ring-2 focus:ring-blue-100 ${errors.oldPassword ? "border-red-500" : "border-slate-300"}`}
              />
              <button
                type="button"
                onClick={() => setShowOldPassword(!showOldPassword)}
                className="absolute right-4 top-1/2 -translate-y-1/2 text-slate-500 hover:text-slate-700"
              >
                {showOldPassword ? <FaEyeSlash size={18} /> : <FaEye size={18} />}
              </button>
            </div>
            {errors.oldPassword && (
              <p className="mt-2 text-sm text-red-600">{errors.oldPassword}</p>
            )}
          </div>

          <div>
            <label className="mb-2 block text-sm font-medium text-slate-700">
              New Password
            </label>
            <div className="relative">
              <input
                type={showNewPassword ? "text" : "password"}
                name="newPassword"
                placeholder="Enter your new password"
                value={form.newPassword}
                onChange={handleChange}
                className={`w-full rounded-xl border px-4 py-3 pr-12 text-sm text-slate-900 shadow-sm transition focus:border-blue-500 focus:outline-none focus:ring-2 focus:ring-blue-100 ${errors.newPassword ? "border-red-500" : "border-slate-300"}`}
              />
              <button
                type="button"
                onClick={() => setShowNewPassword(!showNewPassword)}
                className="absolute right-4 top-1/2 -translate-y-1/2 text-slate-500 hover:text-slate-700"
              >
                {showNewPassword ? <FaEyeSlash size={18} /> : <FaEye size={18} />}
              </button>
            </div>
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
