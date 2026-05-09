import React, { useEffect, useState } from "react";
import API from "../../api/axios";
import { FaStar } from "react-icons/fa";
import toast from "react-hot-toast";

const StoreList = () => {
  const [stores, setStores] = useState([]);
  const [ratings, setRatings] = useState({});
  const [search, setSearch] = useState("");

  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  const [page, setPage] = useState(1);
  const limit = 5;

  const [sortBy, setSortBy] = useState("");
  const [order, setOrder] = useState("asc");

  const fetchStores = async () => {
    try {
      setLoading(true);

      const res = await API.get(`/user/stores?sortBy=${sortBy}&order=${order}`);
      setStores(res.data);

      const initialRatings = {};
      res.data.forEach((store) => {
        initialRatings[store.id] = store.userRating || 0;
      });

      setRatings(initialRatings);
    } catch (err) {
      setError(err.response?.data?.message || "Failed to load stores");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchStores();
  }, [sortBy, order]);

  const handleRatingChange = (storeId, value) => {
    setRatings((prev) => ({
      ...prev,
      [storeId]: value,
    }));
  };

  const submitRating = async (storeId) => {
    try {
      const rating = ratings[storeId];

      await API.post("/user/ratings", {
        storeId,
        rating,
      });

      await fetchStores();

      toast.success("Rating saved!");
    } catch (err) {
      toast.error("Error saving rating");
    }
  };

  const filteredStores = stores.filter(
    (store) =>
      store.name.toLowerCase().includes(search.toLowerCase()) ||
      store.address.toLowerCase().includes(search.toLowerCase()),
  );

  const totalPages = Math.ceil(filteredStores.length / limit);
  const startIndex = (page - 1) * limit;
  const paginatedStores = filteredStores.slice(startIndex, startIndex + limit);

  if (loading) {
    return (
      <div className="text-center mt-10 text-gray-500">Loading stores...</div>
    );
  }

  if (error) {
    return <div className="text-center mt-10 text-red-500">{error}</div>;
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 to-slate-100 p-8">
      <div className="max-w-4xl mx-auto">
        <div className="mb-8">
          <h2 className="text-4xl font-bold text-slate-900 mb-2">
            Browse Stores
          </h2>
          <p className="text-slate-600">
            Rate stores and share your experience
          </p>
        </div>

        <div className="mb-8 flex flex-col sm:flex-row gap-4">
          <input
            type="text"
            placeholder="Search stores by name or address..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="flex-1 rounded-xl border border-slate-300 px-4 py-3 text-sm text-slate-900 shadow-sm transition focus:border-blue-500 focus:outline-none focus:ring-2 focus:ring-blue-100"
          />

          <div className="relative w-48">
            <select
              value={sortBy}
              onChange={(e) => setSortBy(e.target.value)}
              className="w-full appearance-none rounded-xl border border-slate-300 bg-white px-4 py-3 pr-10 text-sm text-slate-700 shadow-sm transition-all duration-200 hover:border-slate-400 focus:border-blue-500 focus:outline-none focus:ring-2 focus:ring-blue-100"
            >
              <option value="">Sort By</option>
              <option value="name">Name</option>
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

        <div className="space-y-4">
          {paginatedStores.map((store) => (
            <div
              key={store.id}
              className="group relative overflow-hidden rounded-xl border border-slate-200 bg-white p-6 shadow-sm transition hover:shadow-lg hover:border-slate-300"
            >
              <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-6">
                <div className="flex-1">
                  <h3 className="text-xl font-semibold text-slate-900 mb-2">
                    {store.name}
                  </h3>
                  <p className="text-sm text-slate-600 mb-3">{store.address}</p>

                  <div className="flex items-center gap-2 text-sm">
                    <FaStar size={16} className="text-amber-400" />
                    <span className="text-slate-700">
                      {store.averageRating
                        ? `${store.averageRating} / 5`
                        : "No ratings yet"}
                    </span>
                  </div>
                </div>

                <div className="flex flex-col items-start md:items-end gap-3">
                  <div className="flex gap-2">
                    {[1, 2, 3, 4, 5].map((star) => (
                      <FaStar
                        key={star}
                        size={20}
                        className={`cursor-pointer transition ${
                          (ratings[store.id] || store.userRating || 0) >= star
                            ? "text-amber-400"
                            : "text-slate-300"
                        }`}
                        onClick={() => handleRatingChange(store.id, star)}
                      />
                    ))}
                  </div>

                  <div className="text-xs text-slate-500">
                    {store.userRating
                      ? `Saved: ${store.userRating}/5`
                      : "Not rated yet"}
                  </div>

                  <button
                    onClick={() => submitRating(store.id)}
                    className="rounded-xl bg-sky-600 px-4 py-2 text-sm font-medium text-white transition hover:bg-sky-700"
                  >
                    {store.userRating ? "Update" : "Save"}
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>

        <div className="flex gap-3 justify-center mt-10">
          <button
            disabled={page === 1}
            onClick={() => setPage(page - 1)}
            className="rounded-xl px-4 py-2 text-sm font-medium border border-slate-300 text-slate-700 transition hover:bg-slate-100 disabled:opacity-40 disabled:cursor-not-allowed"
          >
            Previous
          </button>

          <span className="flex items-center text-sm text-slate-600">
            Page {page} of {totalPages || 1}
          </span>

          <button
            disabled={page === totalPages || totalPages === 0}
            onClick={() => setPage(page + 1)}
            className="rounded-xl px-4 py-2 text-sm font-medium border border-slate-300 text-slate-700 transition hover:bg-slate-100 disabled:opacity-40 disabled:cursor-not-allowed"
          >
            Next
          </button>
        </div>
      </div>
    </div>
  );
};

export default StoreList;
