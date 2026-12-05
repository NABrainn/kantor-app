import { Tagged } from "@/helpers/tagged";

export type RegisterRequest = Tagged<"register-request"> & {
  email: string;
  password: string;
};
