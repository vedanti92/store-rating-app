import React, { useEffect, useState } from "react";
import API from "../../api/axios";
import AddStore from "./AddStore";
import { FaStar } from "react-icons/fa";

const ManageStores = () => {
  const [stores, setStores] = useState([]);
  const [search, setSearch] = useState("");
  const [selectedStore, setSelectedStore] = useState(null);
  const [showAddStore, setShowAddStore] = useState(false);
  const [loading, setLoading] = useState(true);
  const [sortBy, setSortBy] = useState("");
  const [order, setOrder] = useState("asc");

  const fetchStores = async () => {
    try {
      const res = await API.get(
        `/admin/stores?sortBy=${sortBy}&order=${order}`,
      );
      setStores(res.data);
    } catch (err) {
      console.log("Error fetching stores", err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchStores();
  }, [sortBy, order]);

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
    <div className="min-h-screen bg-gradient-to-br from-slate-50 to-slate-100 p-8">
      <div className="max-w-7xl mx-auto">
        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between mb-10">
          <div>
            <h1 className="text-4xl font-bold text-slate-900 mb-2">
              Manage Stores
            </h1>
            <p className="text-slate-600">Add and manage store listings</p>
          </div>
          <button
            onClick={() => setShowAddStore(true)}
            className="mt-4 sm:mt-0 rounded-xl bg-sky-600 px-6 py-3 text-sm font-semibold text-white shadow-lg shadow-sky-500/20 transition hover:bg-sky-700"
          >
            + Add Store
          </button>
        </div>

        {showAddStore && (
          <AddStore
            onClose={() => setShowAddStore(false)}
            refresh={fetchStores}
          />
        )}

        <div className="mb-8 flex flex-col sm:flex-row gap-4">
          <input
            type="text"
            placeholder="Search by name, email, or address..."
            className="flex-1 rounded-xl border border-slate-300 px-4 py-3 text-sm text-slate-900 shadow-sm transition focus:border-blue-500 focus:outline-none focus:ring-2 focus:ring-blue-100"
            onChange={(e) => setSearch(e.target.value)}
          />

          <div className="relative w-48">
            <select
              value={sortBy}
              onChange={(e) => setSortBy(e.target.value)}
              className="w-full appearance-none rounded-xl border border-slate-300 bg-white px-4 py-3 pr-10 text-sm text-slate-700 shadow-sm transition-all duration-200 hover:border-slate-400 focus:border-blue-500 focus:outline-none focus:ring-2 focus:ring-blue-100"
            >
              <option value="">Sort By</option>
              <option value="name">Name</option>
              <option value="email">Email</option>
              <option value="address">Address</option>
              <option value="average_rating">Rating</option>
            </select>

            <div className="pointer-events-none absolute inset-y-0 right-3 flex items-center text-slate-500">
              ▼
            </div>
          </div>

          <div className="relative w-44">
            <select
              value={order}
              onChange={(e) => setOrder(e.target.value)}
              className="w-full appearance-none rounded-xl border border-slate-300 bg-white px-4 py-3 pr-10 text-sm text-slate-700 shadow-sm transition-all duration-200 hover:border-slate-400 focus:border-blue-500 focus:outline-none focus:ring-2 focus:ring-blue-100"
            >
              <option value="asc">Ascending</option>
              <option value="desc">Descending</option>
            </select>

            <div className="pointer-events-none absolute inset-y-0 right-3 flex items-center text-slate-500">
              ▼
            </div>
          </div>
        </div>

        <div className="overflow-hidden rounded-xl border border-slate-200 bg-white shadow-md">
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead>
                <tr className="border-b border-slate-200 bg-slate-50">
                  <th className="px-6 py-4 text-left text-sm font-semibold text-slate-900">
                    Name
                  </th>
                  <th className="px-6 py-4 text-left text-sm font-semibold text-slate-900">
                    Email
                  </th>
                  <th className="px-6 py-4 text-left text-sm font-semibold text-slate-900">
                    Address
                  </th>
                  <th className="px-6 py-4 text-left text-sm font-semibold text-slate-900">
                    Rating
                  </th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-200">
                {filteredStores.map((store) => (
                  <tr
                    key={store.id}
                    onClick={() => setSelectedStore(store)}
                    className="cursor-pointer transition hover:bg-slate-50"
                  >
                    <td className="px-6 py-4 text-sm text-slate-900 font-medium">
                      {store.name}
                    </td>
                    <td className="px-6 py-4 text-sm text-slate-600">
                      {store.email}
                    </td>
                    <td className="px-6 py-4 text-sm text-slate-600">
                      {store.address}
                    </td>
                    <td className="px-6 py-4 text-sm text-slate-900 font-semibold">
                      <div className="flex items-center gap-2 text-sm">
                        <span>
                          {store.averageRating
                            ? Number(store.averageRating).toFixed(1)
                            : "0.0"}
                        </span>
                        <FaStar size={16} className="text-amber-400" />
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        {/* Store Detail Modal */}
        {selectedStore && (
          <div className="fixed inset-0 bg-slate-950/50 flex items-center justify-center p-4 z-50">
            <div className="w-full max-w-md rounded-xl bg-white p-8 shadow-xl">
              <h2 className="text-2xl font-bold text-slate-900 mb-6">
                {selectedStore.name}
              </h2>

              <div className="space-y-4 mb-8">
                <div>
                  <p className="text-xs font-medium text-slate-500 mb-1">
                    Email
                  </p>
                  <p className="text-slate-900">{selectedStore.email}</p>
                </div>
                <div>
                  <p className="text-xs font-medium text-slate-500 mb-1">
                    Address
                  </p>
                  <p className="text-slate-900">{selectedStore.address}</p>
                </div>
                <div>
                  <p className="text-xs font-medium text-slate-500 mb-1">
                    Average Rating
                  </p>
                  <p className="text-slate-900 font-semibold text-lg">
                    ⭐{" "}
                    {selectedStore.averageRating
                      ? Number(selectedStore.averageRating).toFixed(1)
                      : "0.0"}{" "}
                    / 5
                  </p>
                </div>
              </div>

              <button
                className="w-full rounded-xl border border-slate-300 px-4 py-3 text-sm font-medium text-slate-900 transition hover:bg-slate-50"
                onClick={() => setSelectedStore(null)}
              >
                Close
              </button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default ManageStores;
