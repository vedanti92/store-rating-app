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

  const fetchStores = async () => {
    try {
      setLoading(true);

      const res = await API.get("/user/stores");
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
  }, []);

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

      setStores((prev) =>
        prev.map((store) =>
          store.id === storeId ? { ...store, userRating: rating } : store,
        ),
      );

      toast.success("Rating saved!");
    } catch (err) {
      toast.error("Error saving rating");
    }
  };

  const filteredStores = stores.filter((store) =>
    store.name.toLowerCase().includes(search.toLowerCase()),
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
    <div className="p-6">
      <h2 className="text-2xl font-bold mb-4">Stores</h2>

      {/* Search */}
      <input
        type="text"
        placeholder="Search stores..."
        value={search}
        onChange={(e) => setSearch(e.target.value)}
        className="w-full p-2 border rounded mb-4"
      />

      {/* Store List */}
      <div className="grid gap-4">
        {paginatedStores.map((store) => (
          <div
            key={store.id}
            className="bg-white shadow p-4 rounded flex justify-between items-center"
          >
            {/* Store Info */}
            <div>
              <h3 className="text-lg font-semibold">{store.name}</h3>
              <p className="text-gray-500">{store.address}</p>

              <div className="text-sm text-gray-700 mt-1">
                <div className="flex">
                  <FaStar size={20} className="text-yellow-400 mr-1" />
                  Average Rating:
                  <span className="font-semibold ml-1">
                    {store.averageRating
                      ? store.averageRating
                      : "No ratings yet"}
                  </span>
                  /5
                </div>
              </div>
            </div>

            {/* Rating Section */}
            <div className="flex flex-col items-end">
              {/* Stars */}
              <div className="flex gap-1">
                {[1, 2, 3, 4, 5].map((star) => (
                  <FaStar
                    key={star}
                    size={18}
                    className={`cursor-pointer transition ${
                      (ratings[store.id] || store.userRating || 0) >= star
                        ? "text-yellow-400"
                        : "text-gray-300"
                    }`}
                    onClick={() => handleRatingChange(store.id, star)}
                  />
                ))}
              </div>

              <div className="text-sm text-gray-600 mt-1">
                {store.userRating
                  ? `Saved: ${store.userRating}/5`
                  : "Not rated yet"}
              </div>

              <button
                onClick={() => submitRating(store.id)}
                className="mt-2 px-3 py-1 rounded bg-blue-600 text-white hover:bg-blue-700"
              >
                {store.userRating ? "Update Rating" : "Save Rating"}
              </button>
            </div>
          </div>
        ))}
      </div>

      {/* Pagination */}
      <div className="flex gap-2 mt-6">
        <button
          disabled={page === 1}
          onClick={() => setPage(page - 1)}
          className="px-3 py-1 bg-gray-200 rounded disabled:opacity-50"
        >
          Prev
        </button>

        <button
          disabled={page === totalPages || totalPages === 0}
          onClick={() => setPage(page + 1)}
          className="px-3 py-1 bg-gray-200 rounded disabled:opacity-50"
        >
          Next
        </button>
      </div>
    </div>
  );
};

export default StoreList;
