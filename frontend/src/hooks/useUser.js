import { useQuery } from "@tanstack/react-query";
import { getUserById } from "../lib/api";

const useUser = (id) => {
  const user = useQuery({
    queryKey: ["user", id],
    queryFn: () => getUserById(id),
    retry: false, // auth check
  });

  return { isLoading: user.isLoading, user: user.data };
};

export default useUser;
