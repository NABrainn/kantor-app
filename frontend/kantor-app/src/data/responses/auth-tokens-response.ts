import { Tagged } from "@/helpers/tagged";

export type AuthTokensResponse = Tagged<"auth-tokens-response"> & {
  accessToken: string;
  tokenType: string;
  expiresIn: number;
};
