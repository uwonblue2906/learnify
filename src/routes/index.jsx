import { createBrowserRouter } from "react-router-dom";
import App from "../App";
import Login from "../pages/Login";
import Register from "../pages/Register";
import Dashboard from "../pages/Dashboard";
import Courses from "../pages/Courses";
import Account from "../pages/Account";
import Content from "../pages/Content";

import ProtectedRoute from "../components/ProtectedRoute";
import SubMateri from "../pages/SubMateri";

export const router = createBrowserRouter([
  { path: "/", element: <App /> },
  { path: "/login", element: <Login /> },
  { path: "/register", element: <Register /> },

  {
    path: "/dashboard",
    element: (
      <ProtectedRoute>
        <Dashboard />
      </ProtectedRoute>
    ),
  },

  {
    path: "/courses",
    element: (
      <ProtectedRoute>
        <Courses />
      </ProtectedRoute>
    ),
  },

  {
    path: "/account",
    element: (
      <ProtectedRoute>
        <Account />
      </ProtectedRoute>
    ),
  },
  {
    path: "/materi/:id",
    element: (
      <ProtectedRoute>
        <SubMateri />
      </ProtectedRoute>
    ),
  },
  {
    path: "/submateri/:id",
    element: (
      <ProtectedRoute>
        <Content />
      </ProtectedRoute>
    ),
  },
]);
