import axios from "axios";

export const httpClient = axios.create({
  baseURL: "/api/",
});

httpClient.interceptors.request.use(
  (config) => {
    //發送request前 判斷vuex中是否存在token
    //若存在則統一在http請求的header都加上token
    if (config.data?.needAuth) {
      let token = "";
      if (!!window.localStorage.getItem("token")) {
        token = window.localStorage.getItem("token");
      }
      token && (config.headers.Authorization = "Bearer " + token);
      return config;
    } else {
      return config;
    }
  },
  (error) => {
    return Promise.reject(error);
  }
);
export default function req(method, url, data = null, needAuth = false) {
  method = method.toLowerCase();

  if (method === "post") {
    return httpClient.post(url, data);
  } else if (method === "get") {
    return httpClient.get(url, { params: data });
  } else if (method === "delete") {
    return httpClient.delete(url, { params: data });
  } else if (method === "put") {
    return httpClient.put(url, data);
  } else {
    console.error("未知的method" + method);
    return false;
  }
}
