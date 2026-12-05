import { Transaction } from "./transaction";
import { Wallet } from "./wallet";

export type OperationResult = {
  transaction: Transaction;
  wallet: Wallet;
};
