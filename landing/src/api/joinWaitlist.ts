import type { Language } from "../content/landingContent";

const requestTimeoutInMilliseconds = 10_000;

type WaitlistEntry = {
  email: string;
  language: Language;
};

export async function joinWaitlist(entry: WaitlistEntry): Promise<void> {
  const response = await fetch(
    `${import.meta.env.VITE_API_BASE_URL}/waitlist`,
    {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify(entry),
      signal: AbortSignal.timeout(requestTimeoutInMilliseconds),
    },
  );
  if (!response.ok) {
        throw new Error(`Waitlist request failed with status ${response.status}`);
  }
}
