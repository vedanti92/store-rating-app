import React, { useEffect, useState } from "react";
import API from "../../api/axios";
import AddStore from "./AddStore";

const ManageStores = () => {
  const [stores, setStores] = useState([]);
  const [search, setSearch] = useState("");
  const [selectedStore, setSelectedStore] = useState(null);
  const [showAddStore, setShowAddStore] = useState(false);
  const [loading, setLoading] = useState(true);

  const fetchStores = async () => {
    try {
      const res = await API.get("/admin/stores");
      setStores(res.data);
    } catch (err) {
      console.log("Error fetching stores", err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchStores();
  }, []);

  const closeModal = () => setSelectedStore(null);

  if (loading) return <p className="p-6">Loading stores...</p>;

  const filteredStores = stores.filter((s) => {
    return (
      (s.name || "").toLowerCase().includes(search.toLowerCase()) ||
      (s.email || "").toLowerCase().includes(search.toLowerCase()) ||
      (s.address || "").toLowerCase().includes(search.toLowerCase())
    );
  });

  return (
    <div className="p-6">
      <div className="flex justify-between">
        <h1 className="text-2xl font-bold mb-4">Manage Stores</h1>

        {/* Add Store Button */}
        <button
          onClick={() => setShowAddStore(true)}
          className="bg-green-600 text-white px-3 py-1 rounded mb-3"
        >
          + Add Store
        </button>
      </div>

      {/* Add Store Modal */}
      {showAddStore && (
        <AddStore
          onClose={() => setShowAddStore(false)}
          refresh={fetchStores}
        />
      )}

      {/* Search */}
      <div className="mb-4">
        <input
          type="text"
          placeholder="Search stores..."
          className="border p-2 rounded w-1/2"
          onChange={(e) => setSearch(e.target.value)}
        />
      </div>

      {/* Table */}
      <div className="bg-white shadow rounded p-4">
        <table className="w-full border">
          <thead>
            <tr className="bg-gray-100">
              <th className="border p-2">Name</th>
              <th className="border p-2">Email</th>
              <th className="border p-2">Address</th>
              <th className="border p-2">Rating</th>
            </tr>
          </thead>

          <tbody>
            {filteredStores.map((store) => (
              <tr
                key={store.id}
                className="text-center cursor-pointer hover:bg-gray-50"
                onClick={() => setSelectedStore(store)}
              >
                <td className="border p-2">{store.name}</td>
                <td className="border p-2">{store.email}</td>
                <td className="border p-2">{store.address}</td>

                <td className="border p-2 font-semibold">
                  ⭐{" "}
                  {store.averageRating
                    ? Number(store.averageRating).toFixed(1)
                    : "0.0"}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {/* Store Detail Modal */}
      {selectedStore && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex justify-center items-center">
          <div className="bg-white p-6 rounded w-96">
            <h2 className="text-xl font-bold mb-2">{selectedStore.name}</h2>

            <p>{selectedStore.email}</p>
            <p>{selectedStore.address}</p>

            <p className="mt-2 font-semibold">
              ⭐ Rating:{" "}
              {selectedStore.average_rating
                ? Number(selectedStore.average_rating).toFixed(1)
                : "0.0"}
            </p>

            <button
              className="mt-4 bg-red-500 text-white px-3 py-1 rounded"
              onClick={closeModal}
            >
              Close
            </button>
          </div>
        </div>
      )}
    </div>
  );
};

export default ManageStores;
