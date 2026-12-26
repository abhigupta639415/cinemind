import React from "react";

// Shown by <Suspense> while a lazily loaded chunk is downloading.
const Loader = ({ label = "Loading...", overlay = false }) => (
  <div
    role="status"
    className={`flex flex-col items-center justify-center text-white ${
      overlay ? "fixed inset-0 z-50 bg-black/80" : "min-h-screen bg-black"
    }`}
  >
    <div className="w-10 h-10 border-4 border-red-600 border-t-transparent rounded-full animate-spin mb-4" />
    <p className="text-zinc-400 text-sm">{label}</p>
  </div>
);

export default Loader;
