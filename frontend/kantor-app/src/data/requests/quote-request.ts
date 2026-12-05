import { Tagged } from "@/helpers/tagged";

export type QuoteRequest = Tagged<"quote-request"> & {
  type: string; //zrobimy z tego typ
  currency: string; //z tego też
  amount: number;
};
