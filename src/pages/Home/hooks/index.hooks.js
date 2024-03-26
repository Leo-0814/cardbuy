import { useInfiniteQuery, useQuery } from "@tanstack/react-query";
import { queryKey } from "../../../enumerations/queryKey";
import { apiGetCardHot, apiGetCardSearch, apiGetCardSeries } from "../service";

export const useGetCardSearch = (options, params) => {
  return useInfiniteQuery({
    queryKey: [queryKey.CARD, params],
    queryFn: ({ pageParam = 1 }) =>
      apiGetCardSearch({ params, page: pageParam }).then((res) => {
        return res.data.content;
      }),
    ...options,
    getNextPageParam: (lastPage, pages) => {
      if (pages?.length < lastPage?.last_page) {
        return pages.length + 1;
      } else {
        return undefined;
      }
    },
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
    options: {
      ...options,
    },
  });
};

export const useGetCardHot = (options) => {
  return useQuery({
    queryKey: [queryKey.CARD_HOT],
    queryFn: () =>
      apiGetCardHot().then((res) => {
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
    options: {
      ...options,
    },
  });
};

export const usePackOrder = (options) => {
  return useQuery({
    queryKey: [queryKey.PACK_ORDER],
    queryFn: () =>
      apiGetCardHot().then((res) => {
        return res.data.data;
      }),
    options: {
      ...options,
    },
  });
};
