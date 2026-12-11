import { NbpCurrencyCode } from "@/data/enums/currency-code";

export type ArchiveRatesRequest = {
  code: NbpCurrencyCode;
  from: Date;
  to: Date;
};
