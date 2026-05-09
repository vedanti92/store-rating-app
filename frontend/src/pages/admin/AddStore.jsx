import React, { useEffect, useState } from "react";
import toast from "react-hot-toast";
import API from "../../api/axios";

const AddStore = ({ onClose, refresh }) => {
  const [form, setForm] = useState({
    name: "",
    email: "",
    address: "",
    ownerId: "",
  });

  const [owners, setOwners] = useState([]);
  const [errors, setErrors] = useState({});

  useEffect(() => {
    const fetchOwners = async () => {
      try {
        const res = await API.get("/admin/users?role=store_owner");
        setOwners(res.data);
      } catch (err) {
        console.log(err);
      }
    };

    fetchOwners();
  }, []);

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = async () => {
    const validation = {};

    if (!form.name) validation.name = "Store name is required.";
    else if (form.name.length < 20 || form.name.length > 60)
      validation.name = "Store name must be between 20 and 60 characters.";
    if (!form.email) validation.email = "Email is required.";
    else if (!/^[\w-.]+@([\w-]+\.)+[\w-]{2,4}$/.test(form.email))
      validation.email = "Please enter a valid email address.";
    if (!form.address) validation.address = "Address is required.";
    else if (form.address.length > 400)
      validation.address = "Address cannot exceed 400 characters.";
    if (!form.ownerId) validation.ownerId = "Select a store owner.";

    if (Object.keys(validation).length) {
      setErrors(validation);
      toast.error("Please fix the errors before saving.");
      return;
    }

    try {
      await API.post("/admin/stores", form);
      toast.success("Store added successfully.");
      refresh();
      onClose();
    } catch (err) {
      const message = err.response?.data?.message || "Failed to add store.";
      toast.error(message);
    }
  };

  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center">
      <div className="bg-white p-6 rounded w-96">
        <h2 className="text-xl font-bold mb-3">Add Store</h2>

        <div className="mb-2">
          <input
            name="name"
            placeholder="Store Name"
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
            name="ownerId"
            value={form.ownerId}
            className={`border p-2 w-full rounded ${errors.ownerId ? "border-red-500" : "border-gray-300"}`}
            onChange={handleChange}
          >
            <option value="">Select Store Owner</option>

            {owners.map((owner) => (
              <option key={owner.id} value={owner.id}>
                {owner.name} ({owner.email})
              </option>
            ))}
          </select>
          {errors.ownerId && (
            <p className="text-red-600 text-sm mt-1">{errors.ownerId}</p>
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

export default AddStore;
