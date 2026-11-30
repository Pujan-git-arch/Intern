import axios, {
    type AxiosError,
    type InternalAxiosRequestConfig,
} from "axios"
import { clearAccessToken, getAccessToken, setAccessToken } from "./tokenService"


interface RetryConfig extends InternalAxiosRequestConfig {
    _retry?: boolean;
}
const baseURL= "https://dummyjson.com"
const refreshApi = axios.create({
    baseURL,
    timeout: 10000,
    withCredentials: true,
    headers: {
        Accept: "application/json",
    },
});

const api = axios.create({
    baseURL,
    timeout:10000,
    withCredentials: true,
    headers:{
        Accept: "application/json"
    }
})

api.interceptors.request.use(
    (config)=> {
        const token = getAccessToken();

        if (token) {
            config.headers.Authorization = `Bearer ${token}`
        }

        return config
    },
    (error) => {
        return Promise.reject(error);
    }
)

api.interceptors.response.use(
    (response) => response,

    async (error: AxiosError) => {
        const originalRequest = error.config as RetryConfig | undefined;

        if (
            error.response?.status !== 401 ||
            !originalRequest ||
            originalRequest._retry ||
            originalRequest.url?.includes("/auth/login")
        ){
            return Promise.reject(error)
        }

        originalRequest._retry = true;

        try{
            const response = await refreshApi.post<{
                accessToken: string;
                refreshToken: string;
            }>("/auth/refresh", {
                expiresInMins: 1,
            });
            const newAccessToken = response.data.accessToken;

            setAccessToken(newAccessToken);

            originalRequest.headers.Authorization = 
                `Bearer ${newAccessToken}`;

            return api(originalRequest)
        } catch(refreshError){
            clearAccessToken();
            return Promise.reject(refreshError);
        }
    }
);

export default api