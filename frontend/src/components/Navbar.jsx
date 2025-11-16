import React from "react";
import useAuth from "../hooks/useAuth";
import useLogout from "../hooks/useLogout";
import { TbLogout2 } from "react-icons/tb";
import ThemeSelector from "./ThemeSelector";
import { Link } from "react-router";
import SearchBar from "./SearchBar";

const Navbar = () => {
  const { authUser } = useAuth();
  const { logoutMutation } = useLogout();

  return (
    <div className="relative navbar bg-base-200 shadow-xl justify-between px-4">
      {/* Left: App Name */}
      <div className="flex items-center">
        <Link
          to={"/"}
          className="link link-ghost no-underline text-xl text-primary font-bold"
        >
          {/* <img src="/logo.png" alt="Logo" className="w-auto size-15"/> */}
          <span className="text-4xl font-bold flex items-center space-x-1 font-mono bg-clip-text text-transparent bg-gradient-to-r from-primary to-secondary  tracking-wider">
            CoNNet
          </span>
        </Link>
      </div>

      {/* Center: Absolute Center Search */}
      <SearchBar />
      {/* Right: User Info */}
      <div className="flex items-center gap-2">
        <span className="font-medium">{authUser?.name}</span>
        <div className="dropdown dropdown-end">
          <div className="dropdown">
            <div
              tabIndex={0}
              role="button"
              className="btn btn-ghost btn-circle avatar"
            >
              <div className="w-10 rounded-full">
                <img alt="User avatar" src={authUser?.profile || ""} />
              </div>
            </div>
            <ul
              tabIndex={0}
              className="menu menu-sm dropdown-content mt-3 z-[1] p-2 shadow bg-base-200 rounded-box w-52"
            >
              <li>
                <Link to={`/profile`}>Profile</Link>
              </li>
              <li>
                <a>Settings</a>
              </li>
              <li>
                <button onClick={logoutMutation}>
                  <TbLogout2 /> Logout
                </button>
              </li>
            </ul>
          </div>
        </div>
        {/* Theme Selector */}
        <ThemeSelector />
      </div>
    </div>
  );
};

export default Navbar;
