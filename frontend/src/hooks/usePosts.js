import React from "react";
import { getPosts } from "../lib/api";
import { useQuery } from "@tanstack/react-query";

const usePosts = (page) => {
  const posts = useQuery({
    queryKey: ["posts"],
    queryFn: () => getPosts(page),
    retry: false,
  });
  return { isLoading: posts.isLoading, posts: posts.data || [] };
};

export default usePosts;
