import { AxiosError } from "axios";
import { toast } from "react-toastify";

export const clientErrorHelper = (error: Error | AxiosError | any) => {
  console.error(error);
  return toast(error?.response?.data?.message || "Something went wrong !", {
    type: "error",
  });
};
