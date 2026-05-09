import React, { useState } from "react";
import toast from "react-hot-toast";
import API from "../../api/axios";

const AddUser = ({ onClose, refresh }) => {
  const [form, setForm] = useState({
    name: "",
    email: "",
    password: "",
    address: "",
    role: "user",
  });
  const [errors, setErrors] = useState({});

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = async () => {
    const validation = {};

    if (!form.name) validation.name = "Name is required.";
    else if (form.name.length < 20 || form.name.length > 60)
      validation.name = "Name must be between 20 and 60 characters.";
    if (!form.email) validation.email = "Email is required.";
    else if (!/^[\w-.]+@([\w-]+\.)+[\w-]{2,4}$/.test(form.email))
      validation.email = "Please enter a valid email address.";
    if (!form.password) validation.password = "Password is required.";
    else if (!/^(?=.*[A-Z])(?=.*[^A-Za-z0-9]).{8,16}$/.test(form.password))
      validation.password =
        "Password must be 8-16 characters and include at least one uppercase letter and one special character.";
    if (!form.address) validation.address = "Address is required.";
    else if (form.address.length > 400)
      validation.address = "Address cannot exceed 400 characters.";
    if (!form.role) validation.role = "Role is required.";

    if (Object.keys(validation).length) {
      setErrors(validation);
      toast.error("Please fix the errors before saving.");
      return;
    }

    try {
      await API.post("/admin/users", form);
      toast.success("User added successfully.");
      refresh();
      onClose();
    } catch (err) {
      const message = err.response?.data?.message || "Failed to add user.";
      toast.error(message);
    }
  };

  return (
    <div className="fixed inset-0 bg-slate-950/50 flex items-center justify-center p-4 z-50">
      <div className="w-full max-w-md rounded-xl bg-white p-8 shadow-xl">
        <h2 className="text-2xl font-bold text-slate-900 mb-8">Add New User</h2>

        <div className="space-y-5">
          <div>
            <label className="mb-2 block text-sm font-medium text-slate-700">
              Full Name
            </label>
            <input
              name="name"
              placeholder="Jane Doe"
              value={form.name}
              className={`w-full rounded-xl border px-4 py-3 text-sm text-slate-900 shadow-sm transition focus:border-blue-500 focus:outline-none focus:ring-2 focus:ring-blue-100 ${errors.name ? "border-red-500" : "border-slate-300"}`}
              onChange={handleChange}
            />
            {errors.name && (
              <p className="mt-2 text-sm text-red-600">{errors.name}</p>
            )}
          </div>

          <div>
            <label className="mb-2 block text-sm font-medium text-slate-700">
              Email
            </label>
            <input
              name="email"
              placeholder="name@example.com"
              value={form.email}
              className={`w-full rounded-xl border px-4 py-3 text-sm text-slate-900 shadow-sm transition focus:border-blue-500 focus:outline-none focus:ring-2 focus:ring-blue-100 ${errors.email ? "border-red-500" : "border-slate-300"}`}
              onChange={handleChange}
            />
            {errors.email && (
              <p className="mt-2 text-sm text-red-600">{errors.email}</p>
            )}
          </div>

          <div>
            <label className="mb-2 block text-sm font-medium text-slate-700">
              Password
            </label>
            <input
              name="password"
              type="password"
              placeholder="Create a password"
              value={form.password}
              className={`w-full rounded-xl border px-4 py-3 text-sm text-slate-900 shadow-sm transition focus:border-blue-500 focus:outline-none focus:ring-2 focus:ring-blue-100 ${errors.password ? "border-red-500" : "border-slate-300"}`}
              onChange={handleChange}
            />
            {errors.password && (
              <p className="mt-2 text-sm text-red-600">{errors.password}</p>
            )}
          </div>

          <div>
            <label className="mb-2 block text-sm font-medium text-slate-700">
              Address
            </label>
            <input
              name="address"
              placeholder="123 Main St"
              value={form.address}
              className={`w-full rounded-xl border px-4 py-3 text-sm text-slate-900 shadow-sm transition focus:border-blue-500 focus:outline-none focus:ring-2 focus:ring-blue-100 ${errors.address ? "border-red-500" : "border-slate-300"}`}
              onChange={handleChange}
            />
            {errors.address && (
              <p className="mt-2 text-sm text-red-600">{errors.address}</p>
            )}
          </div>

          <div>
            <label className="mb-2 block text-sm font-medium text-slate-700">
              Role
            </label>

            <div className="relative">
              <select
                name="role"
                value={form.role}
                className={`w-full appearance-none rounded-xl border bg-white px-4 py-3 pr-10 text-sm text-slate-700 shadow-sm transition-all duration-200 hover:border-slate-400 focus:border-blue-500 focus:outline-none focus:ring-2 focus:ring-blue-100 ${
                  errors.role ? "border-red-500" : "border-slate-300"
                }`}
                onChange={handleChange}
              >
                <option value="user">User</option>
                <option value="admin">Admin</option>
                <option value="store_owner">Store Owner</option>
              </select>

              <div className="pointer-events-none absolute inset-y-0 right-3 flex items-center text-slate-500">
                ▼
              </div>
            </div>
            {errors.role && (
              <p className="mt-2 text-sm text-red-600">{errors.role}</p>
            )}
          </div>
        </div>

        <div className="mt-8 flex gap-3">
          <button
            onClick={onClose}
            className="flex-1 rounded-xl border border-slate-300 px-4 py-3 text-sm font-medium text-slate-900 transition hover:bg-slate-50"
          >
            Cancel
          </button>
          <button
            onClick={handleSubmit}
            className="flex-1 rounded-xl bg-sky-600 px-4 py-3 text-sm font-semibold text-white transition hover:bg-sky-700"
          >
            Save
          </button>
        </div>
      </div>
    </div>
  );
};

export default AddUser;
