import { useMutation } from "@tanstack/react-query";
import { apiRequestSignUp } from "../service";

export const useSignUp = () => {
  return useMutation({
    mutationFn: (params) => apiRequestSignUp(params).then((res) => res.data),
  });
};
