import { Tagged } from "@/helpers/tagged";

export type UserResponse = Tagged<"user-response"> & {
  id: number;
  email: string;
  createdAt: Date;
};
