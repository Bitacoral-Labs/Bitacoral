import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { expect, test } from "vitest";
import App from "./App";

test("changes the language without losing the typed email", async () => {
  const user = userEvent.setup();
  render(<App initialLanguage="es" />);
  const [spanishInput] = screen.getAllByLabelText("Correo electrónico");
  await user.type(spanishInput, "ana@example.com");

  await user.click(screen.getByRole("link", { name: "EN (English)" }));

  await screen.findByRole("heading", {
    level: 1,
    name: /write what you spend/i,
  });
  const [englishInput] = screen.getAllByLabelText("Email");
  expect(englishInput).toHaveProperty("value", "ana@example.com");
  expect(document.documentElement.lang).toBe("en");
  expect(window.location.pathname).toBe("/en/");
});
