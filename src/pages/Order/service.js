import { requestOrderList } from "../../api";

export const apiRequestOrderList = (params) =>
  requestOrderList("get", `/api/order/list`, params, true);
