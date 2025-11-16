import { useQuery } from "@tanstack/react-query";
import React from "react";
import { getQueryUsers } from "../lib/api";

const useSearch = (search) => {
    
  const query = useQuery({
    queryKey: ["search-users", search],
    queryFn: () => getQueryUsers(search),
    retry: false, // auth check
  });

  return { isLoading: query.isLoading, user: query.data };
};

export default useSearch;
