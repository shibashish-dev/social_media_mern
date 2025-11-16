import React, { useEffect, useRef, useState } from "react";
import useSearch from "../hooks/useSearch";

const SearchBar = () => {
  const searchRef = useRef(null);
  const [search, setSearch] = useState("");
  const [data, setData] = useState([]);
  const { isLoading, user } = useSearch(search);

  useEffect(() => {
    const handleKeyDown = (e) => {
      if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === "k") {
        e.preventDefault();
        searchRef.current?.focus();
      }
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, []);

  useEffect(() => {
    if (searchRef.current) {
      searchRef.current.value = search;
    }

    if (!isLoading && user) {
      setData(user);
    } else {
      setData([]);
    }
  }, [search, isLoading, user]);

  console.log("Search Data:", data);

  return (
    <>
      <div className="absolute left-1/2 transform -translate-x-1/2 w-1/2 max-w-2xl">
        <label className="input flex items-center gap-2 w-full">
          <svg
            className="h-[1em] opacity-50"
            xmlns="http://www.w3.org/2000/svg"
            viewBox="0 0 24 24"
            width="24"
          >
            <g
              strokeLinejoin="round"
              strokeLinecap="round"
              strokeWidth="2.5"
              fill="none"
              stroke="currentColor"
            >
              <circle cx="11" cy="11" r="8"></circle>
              <path d="m21 21-4.3-4.3"></path>
            </g>
          </svg>
          <input
            type="search"
            ref={searchRef}
            className="grow bg-transparent outline-none"
            placeholder="Search"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
          />
          <kbd className="kbd kbd-sm px-3">Ctrl</kbd>
          <kbd className="kbd kbd-sm">K</kbd>
        </label>
      </div>
    </>
  );
};

export default SearchBar;
