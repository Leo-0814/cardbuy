import { useMutation } from "@tanstack/react-query";
import { apiRequestLogin } from "../service";

export const useLogin = () => {
  return useMutation({
    mutationFn: (params) => apiRequestLogin(params).then((res) => res.data),
  });
};
