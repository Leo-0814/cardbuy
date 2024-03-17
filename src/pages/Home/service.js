import {
  requestCardHot,
  requestCardSearch,
  requestCardSeries,
} from "../../api";

export const apiGetCardSearch = ({ params, page }) =>
  requestCardSearch("get", `/api/card/search`, { ...params, page });

export const apiGetCardSeries = (params) =>
  requestCardSeries("get", `/api/card/cardSeries`, params);

export const apiGetCardHot = (params) =>
  requestCardHot("get", `/api/card/hot`, params);
