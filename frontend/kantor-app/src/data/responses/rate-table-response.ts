import { NbpCurrencyCode } from "@/data/enums/currency-code";

export type Rate = {
  code: NbpCurrencyCode;
  currency: string;
  bid: number;
  ask: number;
};

export type RateTableResponse = {
  tableNo: string;
  tradingDate: Date;
  effectiveDate: Date;
  fetchedAt: Date;
  rates: Rate[];
};
