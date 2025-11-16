import React from "react";
import { getCircleRequests } from "../lib/api";
import { useQuery } from "@tanstack/react-query";

const useCircleRequest = () => {
  const {
    data: circleRequests,
    isLoading,
    refetch: refetchCircleRequests,
  } = useQuery({
    queryKey: ["circleRequests"],
    queryFn: getCircleRequests,
  });

  return {
    circleRequests,
    isLoading,
    refetchCircleRequests,
  };
};

export default useCircleRequest;
