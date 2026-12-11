import { NbpCurrencyCode } from "@/data/enums/currency-code";

export type QuoteRequest = {
  type: string; //zrobimy z tego typ
  currency: NbpCurrencyCode;
  amount: number;
};
