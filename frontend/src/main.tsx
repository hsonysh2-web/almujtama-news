import React from "react";
import { createRoot } from "react-dom/client";
import { createBrowserRouter, RouterProvider } from "react-router-dom";
import "./ui/i18n";
import App from "./ui/App";
import Home from "./ui/Home";
import SectionPage from "./ui/SectionPage";
import ArticleDetails from "./ui/ArticleDetails";
import Dashboard from "./ui/Dashboard"; // ✅ أضف هذا السطر

const router = createBrowserRouter([
  {
    path: "/",
    element: <App />,
    children: [
      { index: true, element: <Home /> },
      { path: "section/:key", element: <SectionPage /> },
      { path: "article/:id", element: <ArticleDetails /> },
      { path: "dashboard", element: <Dashboard /> }, // ✅ أضف هذا السطر
    ],
  },
]);

const root = createRoot(document.getElementById("root")!);
root.render(<RouterProvider router={router} />);
