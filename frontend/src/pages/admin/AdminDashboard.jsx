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
    <div className="min-h-screen bg-gradient-to-br from-slate-50 to-slate-100 p-8">
      <div className="max-w-7xl mx-auto">
        <div className="mb-10">
          <h1 className="text-4xl font-bold text-slate-900 mb-2">Admin Dashboard</h1>
          <p className="text-slate-600">Overview of your platform's performance</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <div className="group relative overflow-hidden rounded-xl border border-slate-200 bg-white p-8 shadow-sm transition hover:shadow-lg hover:border-slate-300">
            <div className="absolute top-0 right-0 w-24 h-24 bg-sky-50 rounded-full -mr-10 -mt-10 group-hover:bg-sky-100 transition" />
            <div className="relative">
              <p className="text-sm font-medium text-slate-600 mb-3">Total Users</p>
              <p className="text-5xl font-bold text-slate-900">{stats.totalUsers}</p>
              <p className="text-xs text-slate-500 mt-2">Active accounts</p>
            </div>
          </div>

          <div className="group relative overflow-hidden rounded-xl border border-slate-200 bg-white p-8 shadow-sm transition hover:shadow-lg hover:border-slate-300">
            <div className="absolute top-0 right-0 w-24 h-24 bg-emerald-50 rounded-full -mr-10 -mt-10 group-hover:bg-emerald-100 transition" />
            <div className="relative">
              <p className="text-sm font-medium text-slate-600 mb-3">Total Stores</p>
              <p className="text-5xl font-bold text-slate-900">{stats.totalStores}</p>
              <p className="text-xs text-slate-500 mt-2">Registered stores</p>
            </div>
          </div>

          <div className="group relative overflow-hidden rounded-xl border border-slate-200 bg-white p-8 shadow-sm transition hover:shadow-lg hover:border-slate-300">
            <div className="absolute top-0 right-0 w-24 h-24 bg-amber-50 rounded-full -mr-10 -mt-10 group-hover:bg-amber-100 transition" />
            <div className="relative">
              <p className="text-sm font-medium text-slate-600 mb-3">Total Ratings</p>
              <p className="text-5xl font-bold text-slate-900">{stats.totalRatings}</p>
              <p className="text-xs text-slate-500 mt-2">Customer reviews</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default AdminDashboard;
