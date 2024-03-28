import {
  requestCardHot,
  requestCardSearch,
  requestCardSeries,
  requestPackOrder,
} from "../../api";

export const apiGetCardSearch = ({ params, page }) =>
  requestCardSearch("get", `/api/card/search`, { ...params, page });

export const apiGetCardSeries = (params) =>
  requestCardSeries("get", `/api/card/cardSeries`, params);

export const apiGetCardHot = (params) =>
  requestCardHot("get", `/api/card/hot`, params);

export const apiRequestPackOrder = (params) =>
  requestPackOrder("post", `/api/order/pack`, params, true);
