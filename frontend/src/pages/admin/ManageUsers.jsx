import React, { useEffect, useState } from "react";
import API from "../../api/axios";
import AddUser from "./AddUser";
import { FaStar } from "react-icons/fa";

const ManageUsers = () => {
  const [users, setUsers] = useState([]);
  const [search, setSearch] = useState("");
  const [roleFilter, setRoleFilter] = useState("");
  const [selectedUser, setSelectedUser] = useState(null);
  const [loading, setLoading] = useState(true);
  const [showAddUser, setShowAddUser] = useState(false);
  const [sortBy, setSortBy] = useState("");
  const [order, setOrder] = useState("asc");

  const fetchUsers = async () => {
    try {
      const res = await API.get(`/admin/users?sortBy=${sortBy}&order=${order}`);
      setUsers(res.data);
    } catch (err) {
      console.log("Error fetching users", err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchUsers();
  }, [sortBy, order]);

  const closeModal = () => setSelectedUser(null);

  if (loading) return <p className="p-6">Loading users...</p>;

  const filteredUsers = users.filter((u) => {
    const matchSearch =
      (u.name || "").toLowerCase().includes(search.toLowerCase()) ||
      (u.email || "").toLowerCase().includes(search.toLowerCase()) ||
      (u.address || "").toLowerCase().includes(search.toLowerCase());

    const matchRole = roleFilter ? u.role === roleFilter : true;

    return matchSearch && matchRole;
  });

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 to-slate-100 p-8">
      <div className="max-w-7xl mx-auto">
        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between mb-10">
          <div>
            <h1 className="text-4xl font-bold text-slate-900 mb-2">
              Manage Users
            </h1>
            <p className="text-slate-600">Add and manage platform users</p>
          </div>
          <button
            onClick={() => setShowAddUser(true)}
            className="mt-4 sm:mt-0 rounded-xl bg-sky-600 px-6 py-3 text-sm font-semibold text-white shadow-lg shadow-sky-500/20 transition hover:bg-sky-700"
          >
            + Add User
          </button>
        </div>

        {showAddUser && (
          <AddUser onClose={() => setShowAddUser(false)} refresh={fetchUsers} />
        )}

        <div className="mb-8 space-y-4 sm:space-y-0 sm:flex gap-4">
          <input
            type="text"
            placeholder="Search by name, email, or address..."
            className="flex-1 rounded-xl border border-slate-300 px-4 py-3 text-sm text-slate-900 shadow-sm transition focus:border-blue-500 focus:outline-none focus:ring-2 focus:ring-blue-100"
            onChange={(e) => setSearch(e.target.value)}
          />
          <div className="relative w-52">
            <select
              className="w-full appearance-none rounded-xl border border-slate-300 bg-white px-4 py-3 pr-10 text-sm text-slate-700 shadow-sm transition-all duration-200 hover:border-slate-400 focus:border-blue-500 focus:outline-none focus:ring-2 focus:ring-blue-100"
              onChange={(e) => setRoleFilter(e.target.value)}
            >
              <option value="">All Roles</option>
              <option value="admin">Admin</option>
              <option value="user">User</option>
              <option value="store_owner">Store Owner</option>
            </select>

            <div className="pointer-events-none absolute inset-y-0 right-3 flex items-center text-slate-500">
              ▼
            </div>
          </div>
        </div>

        <div className="flex justify-space-between mb-4">
          <div className="relative w-48 mr-5">
            <select
              value={sortBy}
              onChange={(e) => setSortBy(e.target.value)}
              className="w-full appearance-none rounded-xl border border-slate-300 bg-white px-4 py-3 pr-10 text-sm text-slate-700 shadow-sm transition-all duration-200 hover:border-slate-400 focus:border-blue-500 focus:outline-none focus:ring-2 focus:ring-blue-100"
            >
              <option value="">Sort By</option>
              <option value="name">Name</option>
              <option value="email">Email</option>
              <option value="address">Address</option>
              <option value="role">Role</option>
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
                    Role
                  </th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-200">
                {filteredUsers.map((user) => (
                  <tr
                    key={user.id}
                    onClick={() => setSelectedUser(user)}
                    className="cursor-pointer transition hover:bg-slate-50"
                  >
                    <td className="px-6 py-4 text-sm text-slate-900 font-medium">
                      {user.name}
                    </td>
                    <td className="px-6 py-4 text-sm text-slate-600">
                      {user.email}
                    </td>
                    <td className="px-6 py-4 text-sm text-slate-600">
                      {user.address}
                    </td>
                    <td className="px-6 py-4 text-sm">
                      <span
                        className={`rounded-full px-3 py-1 text-xs font-medium ${
                          user.role === "admin"
                            ? "bg-purple-100 text-purple-700"
                            : user.role === "store_owner"
                              ? "bg-emerald-100 text-emerald-700"
                              : "bg-blue-100 text-blue-700"
                        }`}
                      >
                        {user.role}
                      </span>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        {selectedUser && (
          <div className="fixed inset-0 bg-slate-950/50 flex items-center justify-center p-4 z-50">
            <div className="w-full max-w-md rounded-xl bg-white p-8 shadow-xl">
              <h2 className="text-2xl font-bold text-slate-900 mb-6">
                {selectedUser.name}
              </h2>

              <div className="space-y-4 mb-8">
                <div>
                  <p className="text-xs font-medium text-slate-500 mb-1">
                    Email
                  </p>
                  <p className="text-slate-900">{selectedUser.email}</p>
                </div>
                <div>
                  <p className="text-xs font-medium text-slate-500 mb-1">
                    Address
                  </p>
                  <p className="text-slate-900">{selectedUser.address}</p>
                </div>
                <div>
                  <p className="text-xs font-medium text-slate-500 mb-1">
                    Role
                  </p>
                  <span
                    className={`inline-block rounded-full px-3 py-1 text-xs font-medium ${
                      selectedUser.role === "admin"
                        ? "bg-purple-100 text-purple-700"
                        : selectedUser.role === "store_owner"
                          ? "bg-emerald-100 text-emerald-700"
                          : "bg-blue-100 text-blue-700"
                    }`}
                  >
                    {selectedUser.role}
                  </span>
                </div>
                {selectedUser.role === "store_owner" && (
                  <div>
                    <p className="text-xs font-medium text-slate-500 mb-1">
                      Rating
                    </p>
                    <div className="flex items-center gap-2 text-sm">
                      <span className="text-slate-900 font-semibold">
                        {selectedUser.averageRating || "0.0"}
                      </span>
                      <FaStar size={16} className="text-amber-400" />
                    </div>
                  </div>
                )}
              </div>

              <button
                className="w-full rounded-xl border border-slate-300 px-4 py-3 text-sm font-medium text-slate-900 transition hover:bg-slate-50"
                onClick={closeModal}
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

export default ManageUsers;
