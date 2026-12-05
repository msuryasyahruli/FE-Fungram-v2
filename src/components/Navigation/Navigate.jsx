import React from "react";
import Sidebar from "./Sidebar";
import { Outlet } from "react-router-dom";

const Navigate = () => {
  return (
    <div className="flex min-h-svh w-full bg-white text-gray-900 dark:bg-[#0f1115] dark:text-gray-100">
      <div className="fixed bottom-0 left-0 z-50 bg-white dark:bg-[#14171d] md:w-full md:border-t md:pb-[env(safe-area-inset-bottom)] dark:border-gray-800 minmd:top-0 minmd:h-svh minmd:w-20 minxl:w-52 minmd:border-e">
        <Sidebar />
      </div>
      <main className="w-full flex-1 min-w-0 minmd:ms-20 minxl:ms-48 md:pb-[calc(4rem+env(safe-area-inset-bottom))]">
        <Outlet />
      </main>
    </div>
  );
};

export default Navigate;
