// import "@testing-library/jest-dom";
import { vi } from "vitest";

vi.mock("axios");
vi.mock("next/navigation");
vi.mock("next/image");
vi.mock("next/headers");
vi.mock("next/font/google");
vi.mock("react-lottie");

window.IntersectionObserver = vi.fn(() => ({
    observe: vi.fn(),
    unobserve: vi.fn(),
    disconnect: vi.fn(),
}));

global.console.warn = vi.fn();
global.console.error = vi.fn();
