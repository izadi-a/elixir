import { clientErrorHelper } from "@/helper/clientErrorHelper";
import { api } from "@/lib/axiosConfig";
import { API_BASE_URL } from "@/lib/config";

const fetchEcho = async () => {
  try {
    const {data} = await api.get(
      `${API_BASE_URL}/echo/`,
    );
    return data;
  } catch (error) {
    clientErrorHelper(error);
    throw error;
  }
};

export { fetchEcho };
