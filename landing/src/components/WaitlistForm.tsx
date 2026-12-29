import { useId, useState, type SubmitEvent } from "react";
import { joinWaitlist } from "../api/joinWaitlist";
import logoOnBrand from "../assets/logo-on-brand.svg";
import logoWriting from "../assets/logo-writing.svg";
import type { Language, WaitlistFormContent } from "../content/landingContent";
import WaitlistConfirmation from "./WaitlistConfirmation";

// Long enough to fold the form and write the $ of the logo.
const sendingAnimationInMilliseconds = 1_500;
const closingAnimationInMilliseconds = 650;

type WaitlistStatus =
  "idle" | "sending" | "failed" | "succeeded" | "closing" | "reopened";

type WaitlistFormProps = {
  content: WaitlistFormContent;
  language: Language;
};

function WaitlistForm({ content, language }: WaitlistFormProps) {
  const [email, setEmail] = useState("");
  const [status, setStatus] = useState<WaitlistStatus>("idle");
  const emailInputId = useId();

  async function handleSubmit(event: SubmitEvent) {
    event.preventDefault();
    setStatus("sending");

    try {
      await Promise.all([
        joinWaitlist({ email, language }),
        waitForAnimation(sendingAnimationInMilliseconds),
      ]);
      setStatus("succeeded");
    } catch {
      setStatus("failed");
    }
  }

  async function startAgain() {
    setStatus("closing");
    await waitForAnimation(closingAnimationInMilliseconds);
    setEmail("");
    setStatus("reopened");
  }

  const isSending = status === "sending";
  const isClosing = status === "closing";
  const hasReopened = status === "reopened";
  const showsConfirmation = status === "succeeded" || isClosing;
  const statusMessage =
    isSending || status === "failed" ? content.statusMessages[status] : "";

  return (
    <div className="waitlist-form mx-auto max-w-130">
      {!showsConfirmation && (
        <div
          data-sending={isSending || undefined}
          data-reopened={hasReopened || undefined}
          className="relative"
        >
          <form
            onSubmit={handleSubmit}
            className="folding-form flex flex-col gap-1.5 rounded-3xl bg-white p-1.5 focus-within:ring-4 focus-within:ring-brand-subtle/60 sm:flex-row sm:rounded-full"
          >
            <label htmlFor={emailInputId} className="sr-only">
              {content.emailLabel}
            </label>
            <input
              id={emailInputId}
              type="email"
              autoComplete="email"
              required
              autoFocus={hasReopened}
              maxLength={254}
              placeholder={content.emailPlaceholder}
              value={email}
              onChange={(event) => setEmail(event.target.value)}
              className="plain-autofill min-w-0 flex-1 rounded-full px-5 py-3.5 text-ink outline-none placeholder:text-ink-muted"
            />
            <button
              type="submit"
              disabled={isSending}
              className="cursor-pointer rounded-full bg-brand px-6 py-3.5 font-semibold text-white disabled:cursor-wait"
            >
              {content.submitText}
            </button>
          </form>
          {hasReopened && (
            <img
              src={logoOnBrand}
              alt=""
              className="sheet-logo sheet-logo-leaving"
            />
          )}
          {isSending && (
            <img
              src={logoWriting}
              alt=""
              className="sheet-logo sheet-logo-writing"
            />
          )}
        </div>
      )}
      <div role="status">
        {showsConfirmation ? (
          <WaitlistConfirmation
            content={content.confirmation}
            email={email}
            isClosing={isClosing}
          />
        ) : (
          <p className="mt-2 min-h-6 font-semibold">{statusMessage}</p>
        )}
      </div>
      {showsConfirmation ? (
        <button
          type="button"
          onClick={startAgain}
          disabled={isClosing}
          className="confirmation-action mt-3 cursor-pointer px-4 py-2 font-medium underline"
        >
          {content.confirmation.changeEmailText}
        </button>
      ) : (
        <p className="mt-3 text-sm text-white/80">{content.privacyNote}</p>
      )}
    </div>
  );
}

function waitForAnimation(durationInMilliseconds: number) {
  const prefersReducedMotion = window.matchMedia(
    "(prefers-reduced-motion: reduce)",
  ).matches;
  const duration = prefersReducedMotion ? 0 : durationInMilliseconds;

  return new Promise((resolve) => setTimeout(resolve, duration));
}

export default WaitlistForm;
