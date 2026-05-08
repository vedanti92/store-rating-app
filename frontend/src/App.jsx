import { Route, Routes } from "react-router-dom";
import "./App.css";
import ProtectedRoute from "./components/ProtectedRoute";
import Dashboard from "./pages/admin/Dashboard";
import ManageUsers from "./pages/admin/ManageUsers";
import ManageStores from "./pages/admin/ManageStores";
import Register from "./pages/Register";
import Login from "./pages/Login";
import StoreList from "./pages/user/StoreList";
import UpdatePassword from "./pages/user/UpdatePassword";

function App() {
  return (
    <Routes>
      {/* Authentication Routes */}
      <Route path="/auth/register" element={<Register />} />
      <Route path="/auth/login" element={<Login />} />

      {/* Admin Routes */}
      <Route
        path="/admin/dashboard"
        element={
          <ProtectedRoute allowedRoles={["admin"]}>
            <Dashboard />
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
            <UpdatePassword />
          </ProtectedRoute>
        }
      />

      {/* Store-Owner Routes */}
      <Route
        path="/store-owner/dashboard"
        element={
          <ProtectedRoute allowedRoles={["store_owner"]}>
            <Dashboard />
          </ProtectedRoute>
        }
      />
      <Route
        path="/store-owner/change-password"
        element={
          <ProtectedRoute allowedRoles={["store_owner"]}>
            <ManageUsers />
          </ProtectedRoute>
        }
      />
    </Routes>
  );
}

export default App;
