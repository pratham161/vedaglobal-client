import React from "react";
import ReactDOM from "react-dom/client";
import App from "./App";
import "./index.css";
import VedaGlobal from "./VedaGlobal";
import LoginPage from "./view/Login";
import Unauthorized from "./view/notautherized";
import AdminLayout from "./Admin/adminlayout";
import Allproducts from "./Admin/allproducts";
import { createBrowserRouter, RouterProvider } from "react-router-dom";
import ProtectedRoute from "./protected_route/protected_route";
import Productsbycat from "./view/product_details";

const routes = createBrowserRouter([
  {
    path: "/",
    element: <VedaGlobal />
  },

  { path: "login", element:<LoginPage/> },
  { path: "unauthorized", element: <Unauthorized /> },

  {
    path: "product/:category",
    element: <Productsbycat />
  },

  {
    path: "admin",
    element: (
      <ProtectedRoute allowedRoles={["admin", "superadmin"]}>
        <AdminLayout /> 
      </ProtectedRoute>
    ),
    children: [
      {
        path: "",
        element: <Allproducts />
      },
      
    ]
  }


])



ReactDOM.createRoot(document.getElementById("root")).render(
  <React.StrictMode>
    <RouterProvider router={routes} />
  </React.StrictMode>
);