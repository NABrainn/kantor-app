import { Tagged } from "@/helpers/tagged";

type Rate = {
  code: string;
  currency: string;
  bid: number;
  ask: number;
};

export type RateTableResponse = Tagged<"rate-table-response"> & {
  tableNo: string;
  tradingDate: Date;
  effectiveDate: Date;
  fetchedAt: Date;
  rates: Rate[];
};
