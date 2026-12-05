import { Tagged } from "@/helpers/tagged";

export type SellRequest = Tagged<"sell-request"> & {
  currency: string; //z tego też
  amount: number;
};
