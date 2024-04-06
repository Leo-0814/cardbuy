import { requestGoogleLogin, requestLogin } from "../../api";

export const apiRequestLogin = (params) =>
  requestLogin("post", `/api/member/login`, params);

export const apiRequestGoogleLogin = (params) =>
  requestGoogleLogin("post", `/api/member/oauth/google`, params);
