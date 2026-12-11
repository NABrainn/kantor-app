type HistoricalRate = {
  effectiveDate: Date;
  tableNo: string;
  bid: number;
  ask: number;
};

export type HistoricalRatesResponse = HistoricalRate[];
