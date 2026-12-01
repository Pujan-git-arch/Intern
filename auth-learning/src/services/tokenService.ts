let accessToken: string | null = null;
let refreshToken: string | null = null;

export const setAccessToken = (token: string): void => {
    accessToken = token;
}

export const getAccessToken = (): string | null =>{
    return accessToken;
}

export const clearAccessToken =(): void => {
    accessToken = null;
}

//Refresh token management
export const setRefreshToken = (token: string): void => {
    refreshToken = token;
};

export const getRefreshToken = (): string | null => {
    return refreshToken;
};

// Clear both tokens
export const clearTokens = (): void => {
    accessToken = null;
    refreshToken = null;
};