import React from "react";
import Sidebar from "./Home/Sidebar";
import Navbar from "./Navbar";
import Circle from "./Home/Circle";
import { Navigate, Outlet } from "react-router";
import { useThemeStore } from "../store/useThemeStore";
import useAuth from "../hooks/useAuth";

const Layout = () => {
  const { theme, setTheme } = useThemeStore();
  const { isLoading, authUser } = useAuth();
  const isAuthenticated = Boolean(authUser);

  if (!isAuthenticated) return <Navigate to="/login" />;
  return (
    <div className="h-screen flex flex-col" data-theme={theme}>
      <Navbar />
      <div className="flex flex-1 overflow-hidden">
        {/* <Sidebar /> */}
        {/* Main content section */}
        {/* <div className="flex-1 p-4 overflow-y-auto space-y-4"> */}
        <Outlet />
        {/* </div> */}
        {/* <Circle /> */}
      </div>
    </div>
  );
};

export default Layout;
