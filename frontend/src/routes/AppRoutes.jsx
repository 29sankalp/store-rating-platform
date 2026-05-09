import {
  BrowserRouter,
  Routes,
  Route,
} from "react-router-dom";
import { Navigate } from "react-router-dom";
import ChangePassword
from "../Pages/common/ChangePassword";

import Login from "../Pages/auth/Login";
import Register from "../Pages/auth/Register";
import Users from "../Pages/admin/Users";
import Stores from "../Pages/admin/Stores";

import AdminDashboard from "../Pages/admin/AdminDashboard";

import StoreList from "../Pages/user/StoreList";

import OwnerDashboard from "../Pages/storeOwner/StoreOwnerDashboard";

import ProtectedRoute from "./ProtectedRoute";

import CreateUser from "../Pages/admin/CreateUser";
import CreateStore from "../Pages/admin/CreateStore";
import UserDetails from "../Pages/admin/UserDetails";
import UserDashboard from "../Pages/user/UserDashboard";

function AppRoutes() {

  return (
    <BrowserRouter>

      <Routes>

        {/* AUTH */}

<Route
  path="/"
  element={<Navigate to="/login" />}
/>
        <Route
          path="/login"
          element={<Login />}
        />

        <Route
          path="/register"
          element={<Register />}
        />

        {/* ADMIN */}

        <Route
          path="/admin/dashboard"
          element={
            <ProtectedRoute
              allowedRoles={["ADMIN"]}
            >
              <AdminDashboard />
            </ProtectedRoute>
          }
        />

        {/* NORMAL USER */}

        <Route
          path="/user/stores"
          element={
            <ProtectedRoute
              allowedRoles={["NORMAL_USER"]}
            >
              <StoreList />
            </ProtectedRoute>
          }
        />

        {/* STORE OWNER */}

        <Route
          path="/store-owner/dashboard"
          element={
            <ProtectedRoute
              allowedRoles={["STORE_OWNER"]}
            >
              <OwnerDashboard />
            </ProtectedRoute>
          }
        />

        <Route
  path="/admin/users"
  element={
    <ProtectedRoute
      allowedRoles={["ADMIN"]}
    >
      <Users />
    </ProtectedRoute>
  }
/>

<Route
  path="/admin/stores"
  element={
    <ProtectedRoute
      allowedRoles={["ADMIN"]}
    >
      <Stores />
    </ProtectedRoute>
  }
/>


<Route
  path="/admin/create-user"
  element={
    <ProtectedRoute allowedRoles={["ADMIN"]}>
      <CreateUser />
    </ProtectedRoute>
  }
/>

<Route
  path="/admin/create-store"
  element={
    <ProtectedRoute allowedRoles={["ADMIN"]}>
      <CreateStore />
    </ProtectedRoute>
  }
/>

<Route
  path="/admin/users/:id"
  element={
    <ProtectedRoute allowedRoles={["ADMIN"]}>
      <UserDetails />
    </ProtectedRoute>
  }
/>

<Route
  path="/change-password"
  element={
    <ProtectedRoute
      allowedRoles={[
        "ADMIN",
        "NORMAL_USER",
        "STORE_OWNER",
      ]}
    >
      <ChangePassword />
    </ProtectedRoute>
  }
/>

<Route
  path="*"
  element={
    <h1 className="text-4xl text-center mt-20">
      404 Page Not Found
    </h1>
  }
/>

<Route
  path="/user/dashboard"
  element={
    <ProtectedRoute
      allowedRoles={["NORMAL_USER"]}
    >
      <UserDashboard />
    </ProtectedRoute>
  }
/>

      </Routes>

    </BrowserRouter>
  );
}

export default AppRoutes;