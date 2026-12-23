import { useId, useState, type SubmitEvent } from "react";
import { joinWaitlist } from "../api/joinWaitlist";
import type {
  Language,
  WaitlistFormContent,
  WaitlistStatus,
} from "../content/landingContent";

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
      await joinWaitlist({ email, language });
      setStatus("succeeded");
    } catch {
      setStatus("failed");
    }
  }
  return (
    <div className="mx-auto max-w-130">
      {status !== "succeeded" && (
        <form
          onSubmit={handleSubmit}
          className="flex flex-col gap-1.5 rounded-3xl bg-white p-1.5 focus-within:ring-4 focus-within:ring-brand-subtle/60 sm:flex-row sm:rounded-full"
        >
          <label htmlFor={emailInputId} className="sr-only">
            {content.emailLabel}
          </label>
          <input
            id={emailInputId}
            type="email"
            autoComplete="email"
            required
            maxLength={254}
            placeholder={content.emailPlaceholder}
            value={email}
            onChange={(event) => setEmail(event.target.value)}
            className="plain-autofill min-w-0 flex-1 rounded-full px-5 py-3.5 text-ink outline-none placeholder:text-ink-muted"
          />
          <button
            type="submit"
            disabled={status === "sending"}
            className="cursor-pointer rounded-full bg-brand px-6 py-3.5 font-semibold text-white disabled:cursor-wait disabled:opacity-70"
          >
            {content.submitText}
          </button>
        </form>
      )}
      <p role="status" className="mt-2 min-h-6 font-semibold">
        {content.statusMessages[status]}
      </p>
      <p className="mt-3 text-sm text-white/80">{content.privacyNote}</p>
    </div>
  );
}

export default WaitlistForm;
