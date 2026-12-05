import { Tagged } from "@/helpers/tagged";

export type WalletTopUpRequest = Tagged<"wallet-top-up-request"> & {
  amount: number;
};
