import api from "./api";
import { setAccessToken,setRefreshToken } from "./tokenService";

export interface LoginCredentials {
    username: string;
    password: string;
    expiresInMins?: number;
}

export interface LoginResponse {
    id: number;
    username: string;
    email: string;
    firstName: string;
    lastName:string;
    accessToken: string;
    refreshToken: string;
}

export const login = async (
    credentials: LoginCredentials
): Promise<LoginResponse> => {
    const response = await api.post<LoginResponse>(
        "/auth/login",
        credentials
    );

    setAccessToken(response.data.accessToken)
    setRefreshToken(response.data.refreshToken)

    return response.data;
}

export const getCurrentUser = async () => {
    const response = await api.get("/auth/me");

    return response.data;

}