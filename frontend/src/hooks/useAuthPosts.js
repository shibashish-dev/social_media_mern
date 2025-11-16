import React from "react";
import { getUserPosts } from "../lib/api";
import { useQuery } from "@tanstack/react-query";

const useAuthPosts = (id) => {
  const authPosts = useQuery({
    queryKey: ["authPosts", id],
    queryFn: () => getUserPosts(id),
    retry: false, // auth check
  });

  return { isLoading: authPosts.isLoading, authPosts: authPosts.data || [] };
};

export default useAuthPosts;
