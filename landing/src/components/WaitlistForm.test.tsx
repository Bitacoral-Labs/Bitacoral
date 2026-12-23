import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { beforeEach, expect, test, vi } from "vitest";
import { joinWaitlist } from "../api/joinWaitlist";
import { landingContent } from "../content/landingContent";
import WaitlistForm from "./WaitlistForm";

vi.mock("../api/joinWaitlist");

const content = landingContent.es.waitlist.form;

async function submitEmail(email: string) {
  const user = userEvent.setup();
  render(<WaitlistForm content={content} language="es" />);
  await user.type(screen.getByLabelText(content.emailLabel), email);
  await user.click(screen.getByRole("button", { name: content.submitText }));
}

beforeEach(() => {
  vi.mocked(joinWaitlist).mockReset();
});

test("sends the email and confirms it", async () => {
  vi.mocked(joinWaitlist).mockResolvedValue();

  await submitEmail("ana@example.com");

  expect(joinWaitlist).toHaveBeenCalledWith({
    email: "ana@example.com",
    language: "es",
  });
  await screen.findByText(content.statusMessages.succeeded);
});

test("keeps the form and explains when sending fails", async () => {
  vi.mocked(joinWaitlist).mockRejectedValue(new Error("No connection"));

  await submitEmail("ana@example.com");

  await screen.findByText(content.statusMessages.failed);
  expect(screen.getByLabelText(content.emailLabel)).toHaveProperty(
    "value",
    "ana@example.com",
  );
});

test("does not send an invalid email", async () => {
  await submitEmail("not-an-email");

  expect(joinWaitlist).not.toHaveBeenCalled();
});
