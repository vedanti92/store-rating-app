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
    <div className="p-6">
      <h1 className="text-2xl font-bold mb-6">Store Owner Dashboard</h1>

      <div className="bg-white shadow rounded p-6">
        <h2 className="text-xl font-semibold mb-2">{data.storeName}</h2>

        <div className="flex text-gray-600">
          <FaStar size={20} className="text-yellow-400 mr-1" />
          Average Rating:
          <span className="font-semibold ml-1">
            {data.averageRating ? Number(data.averageRating).toFixed(1) : "0.0"}
          </span>
          /5
        </div>

        <div
          className="font-semibold cursor-pointer text-blue-600 mb-2"
          onClick={() => setShowRaters(!showRaters)}
        >
          Users who rated {showRaters ? "▲" : "▼"}
        </div>

        {/* Collapsible List */}
        {showRaters && (
          <div className="max-h-40 overflow-y-auto border rounded p-2 space-y-2">
            {data.raters.length === 0 ? (
              <p className="text-gray-500 text-sm">No ratings yet</p>
            ) : (
              data.raters.map((user) => (
                <div
                  key={user.id}
                  className="flex justify-between items-center bg-gray-50 p-2 rounded"
                >
                  <div>
                    <p className="font-medium text-sm">{user.name}</p>
                    <p className="text-xs text-gray-500">{user.email}</p>
                  </div>

                  <div className="font-semibold text-sm">
                    ⭐ {user.rating}/5
                  </div>
                </div>
              ))
            )}
          </div>
        )}
      </div>
    </div>
  );
};

export default StoreOwnerDashboard;
