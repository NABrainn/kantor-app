import { Tagged } from "@/helpers/tagged";

export type LoginRequest = Tagged<"login-request"> & {
  email: string;
  password: string;
};
