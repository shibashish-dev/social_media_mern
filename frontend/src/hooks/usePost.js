import React from "react";
import { getPostById } from "../lib/api";
import { useQuery } from "@tanstack/react-query";

const usePost = (id) => {
  const post = useQuery({
    queryKey: ["post", id],
    queryFn: () => getPostById(id),
    retry: false,
  });

  return { isLoading: post.isLoading, post: post.data || null };
};

export default usePost;
