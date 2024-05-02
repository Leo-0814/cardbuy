import { useMutation, useQuery } from "@tanstack/react-query";
import { queryKey } from "../../../enumerations/queryKey";
import { apiRequestDeleteOrder, apiRequestOrderList } from "../service";

export const useGetOrderList = (params, options) => {
  return useQuery({
    queryKey: [queryKey.ORDER_LIST],
    queryFn: () =>
      apiRequestOrderList(params).then((res) => {
        return res.data;
      }),
    ...options,
  });
};

export const useDeleteOrder = (options) => {
  return useMutation({
    mutationFn: (params) =>
      apiRequestDeleteOrder(params).then((res) => {
        return res.data;
      }),
    ...options,
  });
};
