import React, { useEffect, useState } from "react";
import API from "../../api/axios";
import { FaStar } from "react-icons/fa";

const StoreOwnerDashboard = () => {
  const [data, setData] = useState({
    storeName: "",
    averageRating: 0,
    raters: [],
  });

  const [loading, setLoading] = useState(true);
  const [showRaters, setShowRaters] = useState(false);

  const fetchData = async () => {
    try {
      const res = await API.get("/store-owner/dashboard");
      setData(res.data);
    } catch (err) {
      console.log("Error fetching store owner dashboard", err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchData();
  }, []);

  if (loading) {
    return <p className="p-6">Loading dashboard...</p>;
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 to-slate-100 p-8">
      <div className="max-w-2xl mx-auto">
        <div className="mb-10">
          <h1 className="text-4xl font-bold text-slate-900 mb-2">Your Store</h1>
          <p className="text-slate-600">Track ratings and customer feedback</p>
        </div>

        <div className="overflow-hidden rounded-xl border border-slate-200 bg-white shadow-md">
          <div className="px-8 py-10">
            <h2 className="text-3xl font-semibold text-slate-900 mb-6">
              {data.storeName || "Loading..."}
            </h2>

            <div className="mb-8">
              <div className="flex items-center gap-3 mb-4">
                <FaStar size={24} className="text-amber-400" />
                <div>
                  <p className="text-sm text-slate-600">Average Rating</p>
                  <p className="text-3xl font-bold text-slate-900">
                    {data.averageRating
                      ? Number(data.averageRating).toFixed(1)
                      : "0.0"}{" "}
                    <span className="text-lg text-slate-600">/5</span>
                  </p>
                </div>
              </div>
            </div>

            <div className="border-t border-slate-200 pt-6">
              <button
                onClick={() => setShowRaters(!showRaters)}
                className="flex items-center justify-between w-full px-0 py-3 text-left hover:opacity-70 transition"
              >
                <span className="font-semibold text-slate-900">
                  Recent Ratings
                </span>
                <span className="text-slate-500 text-lg">
                  {showRaters ? "▲" : "▼"}
                </span>
              </button>

              {showRaters && (
                <div className="mt-6 space-y-3 max-h-64 overflow-y-auto">
                  {data.raters.length === 0 ? (
                    <p className="text-center text-slate-500 py-6">
                      No ratings yet
                    </p>
                  ) : (
                    data.raters.map((user) => (
                      <div
                        key={user.id}
                        className="flex items-center justify-between rounded-xl bg-slate-50 p-4 border border-slate-200 hover:border-slate-300 transition"
                      >
                        <div>
                          <p className="font-medium text-slate-900">
                            {user.name}
                          </p>
                          <p className="text-xs text-slate-500">{user.email}</p>
                        </div>
                        <div className="flex items-center gap-2">
                          <span className="font-semibold text-slate-900">
                            {user.rating}/5
                          </span>
                          <FaStar size={16} className="text-amber-400" />
                        </div>
                      </div>
                    ))
                  )}
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default StoreOwnerDashboard;
