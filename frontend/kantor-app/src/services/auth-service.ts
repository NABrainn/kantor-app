import { LoginRequest } from "@/data/requests/login-request";
import { RegisterRequest } from "@/data/requests/register-request";
import { AuthTokensResponse } from "@/data/responses/auth-tokens-response";
import { UserResponse } from "@/data/responses/user-response";
import { httpPost } from "@/helpers/http";
import { isMock } from "@/helpers/mode";
import { MockOptions } from "@/data/mock-options";
import { createMockAuthTokens, createMockUser } from "../mock/mock-data";
import { mockResponse } from "../mock/mock-response";

export const registerUser = async (request: RegisterRequest, mockOptions?: MockOptions): Promise<UserResponse> => {
    if (isMock) {
        return mockResponse(() => createMockUser(request), mockOptions);
    }
    return httpPost<RegisterRequest, UserResponse>('/api/auth/register', request)
}

export const login = async (request: LoginRequest, mockOptions?: MockOptions): Promise<AuthTokensResponse> => {
    if (isMock) {
        return mockResponse(createMockAuthTokens, mockOptions);
    }
    return httpPost<LoginRequest, AuthTokensResponse>('/api/auth/login', request)
}
