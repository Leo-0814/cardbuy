import { requestDeleteOrder, requestQueryOrder } from "../../api";

export const apiRequestQueryOrder = (params) =>
  requestQueryOrder("get", `/api/order/query`, params);

export const apiRequestDeleteOrder = (params) =>
  requestDeleteOrder("post", `/api/order/deletePack`, params, true);
