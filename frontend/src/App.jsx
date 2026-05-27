import {
  Routes,
  Route,
} from "react-router-dom";
import AdminDashboard from "./pages/AdminDashboard";

import Login from "./pages/Login";

import Signup from "./pages/Signup";
import OwnerDashboard from "./pages/OwnerDashboard";
import Dashboard from "./pages/Dashboard";


export default function App() {

  return (

    <Routes>

      <Route
        path="/"
        element={<Login />}
      />

      <Route
        path="/signup"
        element={<Signup />}
      />

      <Route
        path="/dashboard"
        element={<Dashboard />}
      />

        <Route
        path="/admin"
        element={<AdminDashboard />}
        />

        <Route
        path="/owner"
        element={<OwnerDashboard />}
        />
    </Routes>
  );
}