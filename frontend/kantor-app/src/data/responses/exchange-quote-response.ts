import { Tagged } from "@/helpers/tagged";
import { RateType } from "../enums/rate-type";
import { TransactionType } from "../enums/transaction-type";

export type ExchangeQuoteResponse = Tagged<"exchange-quote-response"> & {
  type: TransactionType;
  currency: string;
  amount: number;
  rate: number;
  rateType: RateType;
  plnAmount: number;
  tableNo: string;
  effectiveDate: Date;
};
