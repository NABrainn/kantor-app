import { CurrencyCode } from "@/data/enums/currency-code";

export type Balance = {
  currency: CurrencyCode;
  amount: number;
  updatedAt: Date | undefined;
};

export type Wallet = {
  userId: number;
  balances: Balance[];
};
