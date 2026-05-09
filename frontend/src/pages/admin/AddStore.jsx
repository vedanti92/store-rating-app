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
      const payload = {
        name: form.name,
        email: form.email,
        address: form.address,
        owner_id: parseInt(form.ownerId, 10),
      };
      await API.post("/admin/stores", payload);
      toast.success("Store added successfully.");
      refresh();
      onClose();
    } catch (err) {
      const message = err.response?.data?.message || "Failed to add store.";
      toast.error(message);
    }
  };

  return (
    <div className="fixed inset-0 bg-slate-950/50 flex items-center justify-center p-4 z-50">
      <div className="w-full max-w-md rounded-xl bg-white p-8 shadow-xl">
        <h2 className="text-2xl font-bold text-slate-900 mb-8">
          Add New Store
        </h2>

        <div className="space-y-5">
          <div>
            <label className="mb-2 block text-sm font-medium text-slate-700">
              Store Name
            </label>
            <input
              name="name"
              placeholder="My Store"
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
              placeholder="store@example.com"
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
              Store Owner
            </label>

            <div className="relative">
              <select
                name="ownerId"
                value={form.ownerId}
                className={`w-full appearance-none rounded-xl border bg-white px-4 py-3 pr-10 text-sm text-slate-700 shadow-sm transition-all duration-200 hover:border-slate-400 focus:border-blue-500 focus:outline-none focus:ring-2 focus:ring-blue-100 ${
                  errors.ownerId ? "border-red-500" : "border-slate-300"
                }`}
                onChange={handleChange}
              >
                <option value="">Select Store Owner</option>

                {owners.map((owner) => (
                  <option key={owner.id} value={owner.id}>
                    {owner.name} - {owner.email}
                  </option>
                ))}
              </select>

              <div className="pointer-events-none absolute inset-y-0 right-3 flex items-center text-slate-500">
                ▼
              </div>
            </div>
            {errors.ownerId && (
              <p className="mt-2 text-sm text-red-600">{errors.ownerId}</p>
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

export default AddStore;
