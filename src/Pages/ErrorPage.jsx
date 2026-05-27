import React from "react";
import { NavLink, useRouteError } from "react-router-dom";
import { AlertTriangle, ArrowLeft } from "lucide-react";

const ErrorPage = () => {
  const error = useRouteError();

  return (
    <div className="min-h-screen bg-slate-50 flex items-center justify-center px-4">
      <div className="max-w-lg w-full bg-white border border-slate-200 rounded-3xl shadow-sm p-8 text-center">
        {/* Icon */}
        <div className="w-20 h-20 mx-auto rounded-full bg-red-100 flex items-center justify-center text-red-600">
          <AlertTriangle size={40} />
        </div>

        {/* Title */}
        <h1 className="mt-6 text-4xl font-bold text-slate-900">Oops!</h1>

        <p className="mt-3 text-slate-600 leading-7">
          Something went wrong while loading the page. Please try again later or
          go back to the homepage.
        </p>

        {/* Error Details */}
        <div className="mt-6 bg-slate-100 rounded-2xl p-4 text-left">
          <p className="text-sm text-slate-500">Status Code</p>

          <p className="text-lg font-semibold text-slate-900">
            {error?.status || "Unknown Error"}
          </p>

          <p className="mt-4 text-sm text-slate-500">Message</p>

          <p className="text-slate-700 break-words">
            {error?.data || error?.message || "Unexpected error occurred"}
          </p>
        </div>

        {/* Button */}
        <NavLink
          to="/"
          className="mt-8 inline-flex items-center gap-2 rounded-2xl bg-slate-900 px-6 py-3 text-sm font-semibold text-white transition hover:bg-slate-800"
        >
          <ArrowLeft size={18} />
          Back To Home
        </NavLink>
      </div>
    </div>
  );
};

export default ErrorPage;
