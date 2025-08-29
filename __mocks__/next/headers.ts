import { vi } from "vitest";

export const headers = () => Promise.resolve({ get: vi.fn() });
