import { CurrencyCode } from "@/data/enums/currency-code";
import { TransactionType } from "@/data/enums/transaction-type";
import { ArchiveRatesRequest } from "@/data/requests/archive-rates-request";
import { ArchiveTransactionsRequest } from "@/data/requests/archive-transactions-request";
import { RegisterRequest } from "@/data/requests/register-request";
import { QuoteRequest } from "@/data/requests/quote-request";
import { BuyRequest } from "@/data/requests/buy-request";
import { SellRequest } from "@/data/requests/sell-request";
import { WalletTopUpRequest } from "@/data/requests/wallet-top-up-request";
import { AuthTokensResponse } from "@/data/responses/auth-tokens-response";
import { BuyResponse } from "@/data/responses/buy-currency-response";
import { SellResponse } from "@/data/responses/sell-currency-response";
import { TopUpAccountResponse } from "@/data/responses/top-up-account-response";
import { WalletResponse } from "@/data/responses/wallet-response";
import { ExchangeQuoteResponse } from "@/data/responses/exchange-quote-response";
import { HistoricalRatesResponse } from "@/data/responses/historical-rates-response";
import { RateTableResponse } from "@/data/responses/rate-table-response";
import { TransactionHistoryResponse } from "@/data/responses/transaction-history-response";
import { UserResponse } from "@/data/responses/user-response";
import { Transaction } from "@/data/responses/shared/transaction";
import { Wallet } from "@/data/responses/shared/wallet";

export const mockRateTable: RateTableResponse = {
  tableNo: "001/C/NBP/2026",
  tradingDate: new Date("2026-01-02T00:00:00Z"),
  effectiveDate: new Date("2026-01-05T00:00:00Z"),
  fetchedAt: new Date("2026-01-05T09:00:00Z"),
  rates: [
    { code: "EUR", currency: "euro", bid: 4.2, ask: 4.3 },
    { code: "USD", currency: "dolar amerykański", bid: 3.9, ask: 4.0 },
    { code: "GBP", currency: "funt szterling", bid: 5.0, ask: 5.1 },
    { code: "CHF", currency: "frank szwajcarski", bid: 4.5, ask: 4.6 },
  ],
};

export const getMockRate = (currency: CurrencyCode) => {
  const rate = mockRateTable.rates.find((rate) => rate.code === currency);
  if (!rate) {
    throw new Error(`Unsupported mock currency: ${currency}`);
  }
  return rate;
};

export const createMockWallet = (): Wallet => ({
  userId: 1,
  balances: [
    { currency: "PLN", amount: 10000, updatedAt: new Date() },
    { currency: "EUR", amount: 500, updatedAt: new Date() },
    { currency: "USD", amount: 300, updatedAt: new Date() },
    { currency: "GBP", amount: 200, updatedAt: new Date() },
    { currency: "CHF", amount: 100, updatedAt: new Date() },
  ],
});

export const createMockTransaction = (
  type: TransactionType,
  currency: CurrencyCode,
  amount: number,
): Transaction => {
  const isBuy = type === "buy";
  const isTopUp = type === "top-up";
  const rate = isTopUp ? 1 : getMockRate(currency)[isBuy ? "ask" : "bid"];
  const plnAmount = Math.round(amount * rate * 100) / 100;

  return {
    id: Date.now(),
    userId: 1,
    type,
    fromCurrency: isBuy || isTopUp ? "PLN" : currency,
    toCurrency: isTopUp ? "PLN" : isBuy ? currency : "PLN",
    fromAmount: isBuy ? plnAmount : amount,
    toAmount: isBuy ? amount : plnAmount,
    rate,
    rateType: isBuy ? "ask" : "bid",
    nbpTableNo: isTopUp ? "" : mockRateTable.tableNo,
    nbpEffectiveDate: mockRateTable.effectiveDate,
    createdAt: new Date(),
  };
};

export const createMockOperation = (transaction: Transaction) => {
  const wallet = createMockWallet();
  for (const balance of wallet.balances) {
    if (transaction.type !== "top-up" && balance.currency === transaction.fromCurrency) {
      balance.amount = Math.round((balance.amount - transaction.fromAmount) * 100) / 100;
    }
    if (balance.currency === transaction.toCurrency) {
      balance.amount = Math.round((balance.amount + transaction.toAmount) * 100) / 100;
    }
  }
  return { transaction, wallet };
};

export const createMockUser = (request: RegisterRequest): UserResponse => ({
  id: 1,
  email: request.email,
  createdAt: new Date(),
});

export const createMockBuy = (request: BuyRequest): BuyResponse => ({
  ...createMockOperation(createMockTransaction('buy', request.currency, request.amount)),
});

export const createMockSell = (request: SellRequest): SellResponse => ({
  ...createMockOperation(createMockTransaction('sell', request.currency, request.amount)),
});

export const createMockWalletResponse = (): WalletResponse => ({
  ...createMockWallet(),
});

export const createMockTopUp = (request: WalletTopUpRequest): TopUpAccountResponse => ({
  ...createMockOperation(createMockTransaction('top-up', "PLN", request.amount)),
});

export const createMockAuthTokens = (): AuthTokensResponse => ({
  accessToken: "mock-access-token",
  tokenType: "Bearer",
  expiresIn: 3600,
});

export const createMockQuote = (request: QuoteRequest): ExchangeQuoteResponse => {
  const type = request.type.toUpperCase();
  if (type !== "buy" && type !== "sell") {
    throw new Error(`Unsupported mock quote type: ${request.type}`);
  }
  const isBuy = type === "buy";
  const rate = getMockRate(request.currency)[isBuy ? "ask" : "bid"];
  return {
    type: type,
    currency: request.currency,
    amount: request.amount,
    rate,
    rateType: isBuy ? "ask" : "bid",
    plnAmount: Math.round(request.amount * rate * 100) / 100,
    tableNo: mockRateTable.tableNo,
    effectiveDate: mockRateTable.effectiveDate,
  };
};

export const createMockRateTable = (): RateTableResponse => ({
  ...mockRateTable,
  rates: mockRateTable.rates.map((rate) => ({ ...rate })),
});

export const createMockRateHistory = (request: ArchiveRatesRequest): HistoricalRatesResponse => {
  const rate = getMockRate(request.code);
  const rates: HistoricalRatesResponse = [];
  for (const date = new Date(request.from); date <= request.to; date.setUTCDate(date.getUTCDate() + 1)) {
    rates.push({
      effectiveDate: new Date(date),
      tableNo: mockRateTable.tableNo,
      bid: rate.bid,
      ask: rate.ask,
    });
  }
  return rates;
};

export const createMockTransactionHistory = (request: ArchiveTransactionsRequest): TransactionHistoryResponse => {
  const transactions = [
    { ...createMockTransaction('buy', "EUR", 100), id: 3 },
    { ...createMockTransaction('sell', "USD", 50), id: 2 },
    { ...createMockTransaction('top-up', "PLN", 1000), id: 1 },
  ].slice(0, Math.max(0, request.limit));
  return transactions;
};
