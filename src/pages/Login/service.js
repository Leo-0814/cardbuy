import { requestLogin } from "../../api";

export const apiRequestLogin = (params) =>
  requestLogin("post", `/api/member/login`, params);
