import { LoginRequest } from "@/data/requests/login-request";
import { RegisterRequest } from "@/data/requests/register-request";
import { AuthTokensResponse } from "@/data/responses/auth-tokens-response";
import { UserResponse } from "@/data/responses/user-response";
import { httpPost } from "@/helpers/http";

export const registerUser = async (request: RegisterRequest): Promise<UserResponse> => {
    return httpPost<RegisterRequest, UserResponse>('/api/auth/register', request)
}

export const login = async (request: LoginRequest): Promise<AuthTokensResponse> => {
    return httpPost<LoginRequest, AuthTokensResponse>('/api/auth/login', request)
}
