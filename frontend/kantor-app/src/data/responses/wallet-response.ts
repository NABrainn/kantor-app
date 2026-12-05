import { Tagged } from "@/helpers/tagged";
import { Wallet } from "./shared/wallet";

export type WalletResponse = Tagged<"wallet-response"> & Wallet;
