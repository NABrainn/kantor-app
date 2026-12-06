import { LoginRequest } from "@/data/requests/login-request";
import { RegisterRequest } from "@/data/requests/register-request";
import { AuthTokensResponse } from "@/data/responses/auth-tokens-response";
import { UserResponse } from "@/data/responses/user-response";
import { httpPost } from "@/helpers/http";
import { isMock } from "@/helpers/mode";

export const registerUser = async (request: RegisterRequest): Promise<UserResponse> => {
    if (isMock) {

    }
    return httpPost<RegisterRequest, UserResponse>('/api/auth/register', request)
}

export const login = async (request: LoginRequest): Promise<AuthTokensResponse> => {
    if (isMock) {

    }
    return httpPost<LoginRequest, AuthTokensResponse>('/api/auth/login', request)
}
