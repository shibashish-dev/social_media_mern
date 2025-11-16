import React from "react";
import { useThemeStore } from '../store/useThemeStore';

const Loader = () => {
  const { theme } = useThemeStore();
  return (
    <div
      className="min-h-screen flex items-center justify-center"
      data-theme={theme}
    >
      <span className="loading loading-bars loading-lg text-primary"></span>
    </div>
  );
};

export default Loader;
