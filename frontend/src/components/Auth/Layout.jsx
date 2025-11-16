import React from "react";
import { Outlet } from "react-router";
import { useThemeStore } from "../../store/useThemeStore";

const Layout = () => {
  const { theme } = useThemeStore();
  return (
    <div
      className="min-h-screen bg-base-200 flex items-center justify-center p-4"
      data-theme={theme}
    >
      <Outlet />
    </div>
  );
};

export default Layout;
