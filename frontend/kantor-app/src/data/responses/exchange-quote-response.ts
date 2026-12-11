import { NbpTableCCurrencyCode } from "@/data/enums/currency-code";
import { RateType } from "../enums/rate-type";
import { TransactionType } from "../enums/transaction-type";

export type ExchangeQuoteResponse = {
  type: TransactionType;
  currency: NbpTableCCurrencyCode;
  amount: number;
  rate: number;
  rateType: RateType;
  plnAmount: number;
  tableNo: string;
  effectiveDate: Date;
};
