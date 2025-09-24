import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import { createBrowserRouter, RouterProvider } from "react-router-dom";

import "./index.css";
import App from "./App.jsx";
import Create from "./Create.jsx";
import Home from "./Home.jsx";
import BlogDetails from "./BlogDetails.jsx";
import NotFound from "./NotFound.jsx";

// Define Routes
const routes = createBrowserRouter([
  {
    path: "/",
    element: <App />,
    children: [
      {
        index: true,
        element: <Home />,
      },
      {
        path: "/create",
        element: <Create />,
      },
      {
        path: "/blogs/:id", // Dynamic Route
        element: <BlogDetails />,
      },
      {
        path: "*", // wildcard
        element: <NotFound />,
      },
    ],
  },
]);

createRoot(document.getElementById("root")).render(
  <StrictMode>
    <RouterProvider router={routes} />
  </StrictMode>,
);
