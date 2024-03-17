import axios from "axios";

export const httpClient = axios.create({
  baseURL: "/api/",
});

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
