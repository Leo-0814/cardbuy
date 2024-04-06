import { requestCardSeries } from "../../api";

export const apiGetCardSeries = (params) =>
  requestCardSeries("get", `/api/card/cardSeries`, params);
