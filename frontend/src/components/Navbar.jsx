import React from "react";
import { useAuth } from "../context/AuthContext";
import { Link, useNavigate } from "react-router-dom";

const Navbar = () => {
  const { user, logout } = useAuth();
  const navigate = useNavigate();

  const handleLogout = () => {
    logout();
    navigate("/auth/login");
  };

  return (
    <nav className="bg-gray-900 text-white px-6 py-4 flex justify-between items-center shadow-md">
      <h1 className="text-xl font-bold">Store Rating App</h1>
      <div className="flex gap-4 items-center">
        {!user && (
          <>
            <Link className="hover:text-gray-300" to="/auth/login">
              Login
            </Link>
            <Link className="hover:text-gray-300" to="/auth/register">
              Register
            </Link>
          </>
        )}

        {user?.role === "admin" && (
          <>
            <Link className="hover:text-gray-300" to="/admin/dashboard">
              Dashboard
            </Link>
            <Link className="hover:text-gray-300" to="/admin/users">
              Users
            </Link>
            <Link className="hover:text-gray-300" to="/admin/stores">
              Stores
            </Link>
            <button
              onClick={handleLogout}
              className="bg-red-500 px-3 py-1 rounded hover:bg-red-600"
            >
              Logout
            </button>
          </>
        )}

        {user?.role === "user" && (
          <>
            <Link className="hover:text-gray-300" to="/stores">
              Stores
            </Link>
            <Link className="hover:text-gray-300" to="/user/change-password">
              Change Password
            </Link>
            <button
              onClick={handleLogout}
              className="bg-red-500 px-3 py-1 rounded hover:bg-red-600"
            >
              Logout
            </button>
          </>
        )}

        {user?.role === "store_owner" && (
          <>
            <Link className="hover:text-gray-300" to="/store-owner/dashboard">
              Dashboard
            </Link>
            <Link
              className="hover:text-gray-300"
              to="/store-owner/change-password"
            >
              Change Password
            </Link>
            <button
              onClick={handleLogout}
              className="bg-red-500 px-3 py-1 rounded hover:bg-red-600"
            >
              Logout
            </button>
          </>
        )}
      </div>
    </nav>
  );
};

export default Navbar;
