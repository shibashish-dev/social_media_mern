import React from "react";
import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { getUserCircle } from "../lib/api";

const useCircle = () => {
  const queryClient = useQueryClient();

  const { data: circles = [], isLoading: loadingCircles } = useQuery({
    queryKey: ["circles"],
    queryFn: getUserCircle,
  });

  return { loadingCircles, circles };
};

export default useCircle;
