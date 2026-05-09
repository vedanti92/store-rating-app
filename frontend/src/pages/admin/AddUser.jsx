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
      validation.password = "Password must be 8-16 characters and include at least one uppercase letter and one special character.";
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
    <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center">
      <div className="bg-white p-6 rounded w-96">
        <h2 className="text-xl font-bold mb-3">Add User</h2>

        <div className="mb-2">
          <input
            name="name"
            placeholder="Name"
            value={form.name}
            className={`border p-2 w-full rounded ${errors.name ? "border-red-500" : "border-gray-300"}`}
            onChange={handleChange}
          />
          {errors.name && (
            <p className="text-red-600 text-sm mt-1">{errors.name}</p>
          )}
        </div>
        <div className="mb-2">
          <input
            name="email"
            placeholder="Email"
            value={form.email}
            className={`border p-2 w-full rounded ${errors.email ? "border-red-500" : "border-gray-300"}`}
            onChange={handleChange}
          />
          {errors.email && (
            <p className="text-red-600 text-sm mt-1">{errors.email}</p>
          )}
        </div>
        <div className="mb-2">
          <input
            name="password"
            placeholder="Password"
            type="password"
            value={form.password}
            className={`border p-2 w-full rounded ${errors.password ? "border-red-500" : "border-gray-300"}`}
            onChange={handleChange}
          />
          {errors.password && (
            <p className="text-red-600 text-sm mt-1">{errors.password}</p>
          )}
        </div>
        <div className="mb-2">
          <input
            name="address"
            placeholder="Address"
            value={form.address}
            className={`border p-2 w-full rounded ${errors.address ? "border-red-500" : "border-gray-300"}`}
            onChange={handleChange}
          />
          {errors.address && (
            <p className="text-red-600 text-sm mt-1">{errors.address}</p>
          )}
        </div>

        <div className="mb-2">
          <select
            name="role"
            value={form.role}
            className={`border p-2 w-full rounded ${errors.role ? "border-red-500" : "border-gray-300"}`}
            onChange={handleChange}
          >
            <option value="user">User</option>
            <option value="admin">Admin</option>
            <option value="store_owner">Store Owner</option>
          </select>
          {errors.role && (
            <p className="text-red-600 text-sm mt-1">{errors.role}</p>
          )}
        </div>

        <div className="flex justify-end gap-2">
          <button onClick={onClose} className="px-3 py-1">
            Cancel
          </button>

          <button
            onClick={handleSubmit}
            className="bg-blue-600 text-white px-3 py-1 rounded"
          >
            Save
          </button>
        </div>
      </div>
    </div>
  );
};

export default AddUser;
