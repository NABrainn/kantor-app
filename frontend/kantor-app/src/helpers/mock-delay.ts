const configuredDelay = Number(process.env.EXPO_PUBLIC_MOCK_DELAY ?? 500);

export const mockDelay = Number.isFinite(configuredDelay) && configuredDelay >= 0
  ? configuredDelay
  : 500;

export const waitForMockDelay = () => new Promise<void>((resolve) => setTimeout(resolve, mockDelay));
