import axios from "axios";
import Cookies from "js-cookie";

// instancia personalizada do axios
const api = axios.create({
  baseURL: process.env.NEXT_PUBLIC_API_URL,

  // por padrao as requisicoes enivam e recebm JSON
  headers: {
    "Content-Type": "application/json",
  },
});

api.interceptors.request.use((config) => {

  // busca token salvo nos cookies do navegador
  const token = Cookies.get("token");

  if (token) {
    config.headers.Authorization = `Bearer ${token}`;
  }

  return config;

});

// roda depois que a api responde
api.interceptors.response.use(

  // se deu certo, segue em frente
  (response) => response,
  (error) => {
    if (error.response?.status === 401) {
      Cookies.remove("token");

      // garante que esse codigo so rode no navegador
      if (typeof window !== "undefined") {
        window.location.href = "/";
      }
    }

    return Promise.reject(error);
  }
)

export default api;