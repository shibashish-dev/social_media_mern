import React from "react";
import { getUsers } from "../lib/api";
import { useQuery } from "@tanstack/react-query";

const useUsers = () => {
  const users = useQuery({
    queryKey: ["users"],
    queryFn: getUsers,
    retry: false, // auth check
    refetchOnWindowFocus: true, // Refetch on window focus
    refetchInterval: 10000, // Refetch every 10 seconds
    refetchIntervalInBackground: true, // Continue polling even when tab is inactive
  });

  return { isLoading: users.isLoading, users: users.data };
};

export default useUsers;
