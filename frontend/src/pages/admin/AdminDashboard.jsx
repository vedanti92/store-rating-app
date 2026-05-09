import React, { useEffect, useState } from "react";
import API from "../../api/axios";

const AdminDashboard = () => {
  const [stats, setStats] = useState({
    totalUsers: 0,
    totalStores: 0,
    totalRatings: 0,
  });

  const [loading, setLoading] = useState(true);

  const fetchStats = async () => {
    try {
      const res = await API.get("/admin/dashboard");
      setStats(res.data);
    } catch (err) {
      console.log("Error fetching dashboard stats", err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchStats();
  }, []);

  if (loading) {
    return <p className="p-6">Loading dashboard...</p>;
  }

  return (
    <div className="p-6">
      <h1 className="text-2xl font-bold mb-6">Admin Dashboard</h1>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        <div className="bg-white shadow p-4 rounded">
          <h2 className="text-gray-500">Total Users</h2>
          <p className="text-2xl font-bold">{stats.totalUsers}</p>
        </div>

        <div className="bg-white shadow p-4 rounded">
          <h2 className="text-gray-500">Total Stores</h2>
          <p className="text-2xl font-bold">{stats.totalStores}</p>
        </div>

        <div className="bg-white shadow p-4 rounded">
          <h2 className="text-gray-500">Total Ratings</h2>
          <p className="text-2xl font-bold">{stats.totalRatings}</p>
        </div>
      </div>
    </div>
  );
};

export default AdminDashboard;
