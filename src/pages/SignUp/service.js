import { requestSignUp } from "../../api";

export const apiRequestSignUp = (params) =>
  requestSignUp("post", `/api/member/register`, params);
