import React, { useEffect, useState } from "react";
import API from "../../api/axios";
import AddUser from "./AddUser";

const ManageUsers = () => {
  const [users, setUsers] = useState([]);
  const [search, setSearch] = useState("");
  const [roleFilter, setRoleFilter] = useState("");
  const [selectedUser, setSelectedUser] = useState(null);
  const [loading, setLoading] = useState(true);
  const [showAddUser, setShowAddUser] = useState(false);

  const fetchUsers = async () => {
    try {
      const res = await API.get("/admin/users");
      setUsers(res.data);
    } catch (err) {
      console.log("Error fetching users", err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchUsers();
  }, []);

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
    <div className="p-6">
      <div className="flex justify-between">
        <h1 className="text-2xl font-bold mb-4">Manage Users</h1>

        {/* Add User Button */}
        <button
          onClick={() => setShowAddUser(true)}
          className="bg-green-600 text-white px-3 py-1 rounded mb-3"
        >
          + Add User
        </button>
      </div>

      {/* Add User Modal */}
      {showAddUser && (
        <AddUser onClose={() => setShowAddUser(false)} refresh={fetchUsers} />
      )}

      {/* Filters */}
      <div className="flex gap-2 mb-4">
        <input
          type="text"
          placeholder="Search name/email/address"
          className="border p-2 rounded w-1/2"
          onChange={(e) => setSearch(e.target.value)}
        />

        <select
          className="border p-2 rounded"
          onChange={(e) => setRoleFilter(e.target.value)}
        >
          <option value="">All Roles</option>
          <option value="admin">Admin</option>
          <option value="user">User</option>
          <option value="store_owner">Store Owner</option>
        </select>
      </div>

      {/* Table */}
      <div className="bg-white shadow rounded p-4">
        <table className="w-full border">
          <thead>
            <tr className="bg-gray-100">
              <th className="border p-2">Name</th>
              <th className="border p-2">Email</th>
              <th className="border p-2">Address</th>
              <th className="border p-2">Role</th>
            </tr>
          </thead>

          <tbody>
            {filteredUsers.map((user) => (
              <tr
                key={user.id}
                className="text-center cursor-pointer hover:bg-gray-50"
                onClick={() => setSelectedUser(user)}
              >
                <td className="border p-2">{user.name}</td>
                <td className="border p-2">{user.email}</td>
                <td className="border p-2">{user.address}</td>
                <td className="border p-2">{user.role}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {/* User Detail Modal */}
      {selectedUser && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex justify-center items-center">
          <div className="bg-white p-6 rounded w-96">
            <h2 className="text-xl font-bold mb-2">{selectedUser.name}</h2>

            <p>{selectedUser.email}</p>
            <p>{selectedUser.address}</p>
            <p>{selectedUser.role}</p>

            {selectedUser.role === "store_owner" && (
              <p className="mt-2 font-semibold">
                ⭐ Rating: {selectedUser.rating || "0.0"}
              </p>
            )}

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

export default ManageUsers;
