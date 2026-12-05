import { Tagged } from "@/helpers/tagged";

export type ArchiveRatesRequest = Tagged<"archive-rates-request"> & {
  code: string; //to będzie typ raczej
  from: Date;
  to: Date;
};
