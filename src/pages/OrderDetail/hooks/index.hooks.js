import { useQuery } from "@tanstack/react-query";
import { queryKey } from "../../../enumerations/queryKey";
import { apiRequestQueryOrder } from "../service";

export const useGetOrder = (options) => {
  return useQuery({
    queryKey: [queryKey.QUERY_ORDER],
    queryFn: () =>
      apiRequestQueryOrder().then((res) => {
        return res.data.data;
      }),
    ...options,
  });
};
