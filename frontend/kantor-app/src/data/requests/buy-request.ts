import { Tagged } from "@/helpers/tagged";

export type BuyRequest = Tagged<"buy-request"> & {
  currency: string; //z tego też
  amount: number;
};
