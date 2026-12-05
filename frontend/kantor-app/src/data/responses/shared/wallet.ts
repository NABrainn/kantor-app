type Balance = {
  currency: string;
  amount: number;
  updatedAt: Date | undefined;
};

export type Wallet = {
  userId: number;
  balances: Balance[];
};
