import { useState } from "react";
import "./App.css";
import { createBrowserRouter, Route, RouterProvider } from "react-router-dom";
import Home from "./Pages/Home";
import AboutUs from "./Pages/AboutUs";
import Contact from "./Pages/Contact";
import Countries from "./Pages/Countries";
import ErrorPage from "./Pages/ErrorPage";
import AppLayout from "./components/Layouts/AppLayout";
import CountryDetail from "./Pages/CountryDetail";

function App() {
  const router = createBrowserRouter([
    {
      path: "/",
      element: <AppLayout />,
      errorElement: <ErrorPage />,
      children: [
        {
          path: "/",
          element: <Home />,
        },
        {
          path: "/about",
          element: <AboutUs />,
        },
        {
          path: "/contact",
          element: <Contact />,
        },
        {
          path: "/countries/:region?",
          element: <Countries />,
        },
        {
          path: "/country/:name",
          element: <CountryDetail />,
        },
        {
          path: "*",
          element: <ErrorPage />,
        }
      ],
    },
  ]);

  return <RouterProvider router={router}></RouterProvider>;
}

export default App;
