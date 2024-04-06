import { useQuery } from "@tanstack/react-query";
import { queryKey } from "../../../enumerations/queryKey";
import { apiRequestQueryOrder } from "../service";

export const useGetOrder = (params, options) => {
  return useQuery({
    queryKey: [queryKey.QUERY_ORDER],
    queryFn: () =>
      apiRequestQueryOrder(params).then((res) => {
        return res.data.content;
      }),
    ...options,
  });
};
