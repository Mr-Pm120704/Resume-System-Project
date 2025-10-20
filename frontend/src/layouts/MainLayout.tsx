"use client";

import React, { ReactNode } from "react";
import { useSelector, useDispatch } from "react-redux";
import { RootState } from "@/store";
import { logout } from "@/store/userSlice";
import { useRouter } from "next/navigation";

interface Props {
  children: ReactNode;
}

const MainLayout: React.FC<Props> = ({ children }) => {
  const token = useSelector((state: RootState) => state.auth.token);
  const dispatch = useDispatch();
  const router = useRouter();

  const handleLogout = () => {
    dispatch(logout());
    router.push("/login");
  };

  return (
    <div className="min-h-screen bg-gray-100">
      {/* Header */}
      <header className="flex justify-between items-center p-6 bg-blue-600 text-white shadow-md">
        <h1 className="text-2xl font-bold cursor-pointer" onClick={() => router.push("/")}>
          Next-Gen Resume Builder
        </h1>
        <div>
          {!token ? (
            <button
              onClick={() => router.push("/login")}
              className="bg-white text-blue-600 font-bold px-4 py-2 rounded shadow hover:bg-gray-100 transition"
            >
              Login
            </button>
          ) : (
            <button
              onClick={handleLogout}
              className="bg-red-500 text-white font-bold px-4 py-2 rounded shadow hover:bg-red-600 transition"
            >
              Logout
            </button>
          )}
        </div>
      </header>

      {/* Main Content */}
      <main className="p-6">{children}</main>
    </div>
  );
};

export default MainLayout;
