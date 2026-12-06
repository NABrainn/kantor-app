import { MockOptions } from "@/data/mock-options";
import { waitForMockDelay } from "@/helpers/mock-delay";

export const mockResponse = async <T>(
  createResponse: () => T,
  options?: MockOptions,
): Promise<T> => {
  await waitForMockDelay();
  if (options?.success === false) {
    throw new Error("Mock request failed");
  }
  return createResponse();
};
