import { useInfiniteQuery, useMutation, useQuery } from "@tanstack/react-query";
import { queryKey } from "../../../enumerations/queryKey";
import {
  apiGetCardHot,
  apiGetCardSearch,
  apiGetCardSeries,
  apiRequestPackOrder,
} from "../service";

export const useGetCardSearch = (options, params) => {
  return useInfiniteQuery({
    queryKey: [queryKey.CARD],
    queryFn: ({ pageParam = 1 }) =>
      apiGetCardSearch({ params, page: pageParam }).then((res) => {
        return res.data.content;
      }),
    initialPageParam: 1,
    ...options,
  });
};

export const useGetCardSeries = (options) => {
  return useQuery({
    queryKey: [queryKey.CARD_SERIES],
    queryFn: () =>
      apiGetCardSeries().then((res) => {
        const data = res.data.data;
        let result = [];
        data.map((item) =>
          result.push({
            displayName: item.galleries_name,
            value: item.galleries_id,
            name: "galleries",
          })
        );
        return result;
      }),
    ...options,
  });
};

export const useGetCardHot = (options) => {
  let count = 0;
  return useQuery({
    queryKey: [queryKey.CARD_HOT],
    queryFn: () =>
      count < 1 &&
      apiGetCardHot().then((res) => {
        count++;
        const data = res.data.data;
        let result = [];
        data.map((item) =>
          result.push({
            displayName: item,
            value: item,
            name: "hot",
          })
        );
        return result;
      }),
    ...options,
  });
};

export const usePackOrder = (options) => {
  return useMutation({
    mutationFn: (params) =>
      apiRequestPackOrder(params).then((res) => {
        return res.data;
      }),
    ...options,
  });
};
