import { Navigate, Route, Routes } from "react-router-dom";
import "./App.css";
import ProtectedRoute from "./components/ProtectedRoute";
import AdminDashboard from "./pages/admin/AdminDashboard";
import ManageUsers from "./pages/admin/ManageUsers";
import ManageStores from "./pages/admin/ManageStores";
import Register from "./pages/Register";
import Login from "./pages/Login";
import StoreList from "./pages/user/StoreList";
import UserChangePassword from "./pages/user/UserChangePassword";
import StoreOwnerDashboard from "./pages/storeowner/StoreOwnerDashboard";
import StoreOwnerChangePassword from "./pages/storeowner/StoreOwnerChangePassword";
import Navbar from "./components/Navbar";
import { Toaster } from "react-hot-toast";

function App() {
  return (
    <>
      <Toaster position="top-center" />
      <Navbar />
      <Routes>
        {/* Authentication Routes */}
        <Route path="/auth/register" element={<Register />} />
        <Route path="/auth/login" element={<Login />} />

        {/* Admin Routes */}
        <Route
          path="/admin/dashboard"
          element={
            <ProtectedRoute allowedRoles={["admin"]}>
              <AdminDashboard />
            </ProtectedRoute>
          }
        />
        <Route
          path="/admin/users"
          element={
            <ProtectedRoute allowedRoles={["admin"]}>
              <ManageUsers />
            </ProtectedRoute>
          }
        />
        <Route
          path="/admin/stores"
          element={
            <ProtectedRoute allowedRoles={["admin"]}>
              <ManageStores />
            </ProtectedRoute>
          }
        />

        {/* User Routes */}
        <Route
          path="/stores"
          element={
            <ProtectedRoute allowedRoles={["user"]}>
              <StoreList />
            </ProtectedRoute>
          }
        />
        <Route
          path="/user/change-password"
          element={
            <ProtectedRoute allowedRoles={["user"]}>
              <UserChangePassword />
            </ProtectedRoute>
          }
        />

        {/* Store-Owner Routes */}
        <Route
          path="/store-owner/dashboard"
          element={
            <ProtectedRoute allowedRoles={["store_owner"]}>
              <StoreOwnerDashboard />
            </ProtectedRoute>
          }
        />
        <Route
          path="/store-owner/change-password"
          element={
            <ProtectedRoute allowedRoles={["store_owner"]}>
              <StoreOwnerChangePassword />
            </ProtectedRoute>
          }
        />

        {/* Fallback Route */}
        <Route path="*" element={<Navigate to="/auth/login" replace />} />
      </Routes>
    </>
  );
}

export default App;
