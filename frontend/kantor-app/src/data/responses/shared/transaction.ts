import { CurrencyCode } from "@/data/enums/currency-code";
import { RateType } from "@/data/enums/rate-type";
import { TransactionType } from "@/data/enums/transaction-type";

export type Transaction = {
  id: number;
  userId: number;
  type: TransactionType;
  fromCurrency: CurrencyCode;
  toCurrency: CurrencyCode;
  fromAmount: number;
  toAmount: number;
  rate: number;
  rateType: RateType;
  nbpTableNo: string;
  nbpEffectiveDate: Date;
  createdAt: Date;
};
