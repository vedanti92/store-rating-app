import React, { useEffect, useState } from "react";
import API from "../../api/axios";

const AddStore = ({ onClose, refresh }) => {
  const [form, setForm] = useState({
    name: "",
    email: "",
    address: "",
    ownerId: "",
  });

  const [owners, setOwners] = useState([]);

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
    try {
      await API.post("/admin/stores", form);
      refresh();
      onClose();
    } catch (err) {
      console.log(err);
    }
  };

  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center">
      <div className="bg-white p-6 rounded w-96">
        <h2 className="text-xl font-bold mb-3">Add Store</h2>

        <input
          name="name"
          placeholder="Store Name"
          className="border p-2 w-full mb-2"
          onChange={handleChange}
        />
        <input
          name="email"
          placeholder="Email"
          className="border p-2 w-full mb-2"
          onChange={handleChange}
        />
        <input
          name="address"
          placeholder="Address"
          className="border p-2 w-full mb-2"
          onChange={handleChange}
        />
        <select
          name="ownerId"
          className="border p-2 w-full mb-2"
          onChange={handleChange}
        >
          <option value="">Select Store Owner</option>

          {owners.map((owner) => (
            <option key={owner.id} value={owner.id}>
              {owner.name} ({owner.email})
            </option>
          ))}
        </select>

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
