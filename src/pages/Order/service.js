import { requestQueryOrder } from "../../api";

export const apiRequestQueryOrder = (params) =>
  requestQueryOrder(
    "get",
    `/api/order/query?orderId=${params.orderId}`,
    params,
    true
  );
