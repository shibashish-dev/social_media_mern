import React from "react";
import { Link, Navigate, Route, Routes } from "react-router";
import { Toaster } from "react-hot-toast";
import Home from "./pages/Home";
import Login from "./pages/auth/Login";
import Signup from "./pages/auth/Signup";
import AuthLayout from "./components/Auth/Layout";
import MainLayout from "./components/Layout";
import useAuth from "./hooks/useAuth";
import Loader from "./components/Loader";
import Profile from "./pages/auth/Profile";
import UserProfile from "./pages/Profile";
import Post from "./pages/Post";

const App = () => {
  const { isLoading, authUser } = useAuth();
  const isAuthenticated = Boolean(authUser);

  if (isLoading) {
    return <Loader />;
  }

  return (
    <div className="h-screen">
      <Routes>
        {/* Auth layout */}
        <Route element={<AuthLayout />}>
          <Route
            path="/login"
            element={!isAuthenticated ? <Login /> : <Navigate to="/" />}
          />
          <Route
            path="/signup"
            element={!isAuthenticated ? <Signup /> : <Navigate to="/" />}
          />
        </Route>

        {/* Main layout */}
        <Route element={<MainLayout />}>
          <Route
            path="/"
            element={isAuthenticated ? <Home /> : <Navigate to="/login" />}
          />
          <Route
            path="/profile"
            element={isAuthenticated ? <Profile /> : <Navigate to="/login" />}
          />
          <Route
            path="/profile/:id"
            element={
              isAuthenticated ? <UserProfile /> : <Navigate to="/login" />
            }
          />
          <Route path="/post/:id" element={<Post />} />
        </Route>
        <Route
          path="*"
          element={
            <div className="flex h-screen items-center justify-center">
              <div className="text-center">
                <h1 className="text-4xl font-bold mb-4">404</h1>
                <p className="text-xl mb-6">Page not found</p>
                <Link to={"/"} className="text-primary hover:underline">
                  Go back to home
                </Link>
              </div>
            </div>
          }
        />
      </Routes>
      <Toaster position="top-right" />
      {/* 404 route - this will catch any undefined routes */}
    </div>
  );
};

export default App;
