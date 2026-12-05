import { Tagged } from "@/helpers/tagged";

type HistoricalRate = {
  effectiveDate: Date;
  tableNo: string;
  bid: number;
  ask: number;
};

export type HistoricalRatesResponse = Tagged<"historical-rates-response"> &
  HistoricalRate[];
