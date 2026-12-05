import { Tagged } from "@/helpers/tagged";

export type User = Tagged<"user-response"> & {
  id: number;
  email: string;
  createdAt: Date;
};
