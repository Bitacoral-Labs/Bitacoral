import { cleanup } from "@testing-library/react";
import { afterEach, vi } from "vitest";

// jsdom has no screen, so these two browser features do not exist in it.
class IntersectionObserverStub {
  observe() {}
  unobserve() {}
  disconnect() {}
}

vi.stubGlobal("IntersectionObserver", IntersectionObserverStub);
vi.stubGlobal("matchMedia", () => ({ matches: false }));

afterEach(cleanup);
