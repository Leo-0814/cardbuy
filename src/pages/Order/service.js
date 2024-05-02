import { requestDeleteOrder, requestOrderList } from "../../api";

export const apiRequestOrderList = (params) =>
  requestOrderList("get", `/api/order/list`, params, true);

export const apiRequestDeleteOrder = (params) =>
  requestDeleteOrder("post", `/api/order/deletePack`, params, true);
