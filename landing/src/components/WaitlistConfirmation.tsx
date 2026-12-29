import type { CSSProperties } from "react";
import checkIcon from "../assets/icons/check.svg";
import logoOnBrand from "../assets/logo-on-brand.svg";
import type { WaitlistConfirmationContent } from "../content/landingContent";

type WaitlistConfirmationProps = {
  content: WaitlistConfirmationContent;
  email: string;
  isClosing: boolean;
};

function WaitlistConfirmation({
  content,
  email,
  isClosing,
}: WaitlistConfirmationProps) {
  const details = [
    { label: content.emailLabel, value: email },
    { label: content.nextStepLabel, value: content.nextStep },
  ];

  return (
    <div data-closing={isClosing || undefined} className="relative">
      <div className="confirmation-space">
        <div className="confirmation-sheet rounded-3xl bg-white p-6 text-left text-ink">
          <div className="flex items-center gap-4">
            <span className="confirmation-badge flex size-12 shrink-0 items-center justify-center rounded-full bg-brand">
              <img
                src={checkIcon}
                alt=""
                className="confirmation-check size-6"
              />
            </span>
            <p
              style={lineStyle(0)}
              className="confirmation-line text-xl leading-7 font-bold sm:text-2xl"
            >
              {content.title}
            </p>
          </div>
          <dl className="mt-5">
            {details.map((detail, index) => (
              <div
                key={detail.label}
                style={lineStyle(index + 1)}
                className="confirmation-line border-t border-line py-3 sm:flex sm:justify-between sm:gap-6"
              >
                <dt className="text-ink-muted">{detail.label}</dt>
                <dd className="font-semibold wrap-anywhere">{detail.value}</dd>
              </div>
            ))}
          </dl>
          <p
            style={lineStyle(details.length + 1)}
            className="confirmation-line border-t border-line pt-4 text-ink-muted"
          >
            {content.note}
          </p>
        </div>
      </div>
      <img src={logoOnBrand} alt="" className="sheet-logo sheet-logo-leaving" />
    </div>
  );
}

function lineStyle(lineIndex: number) {
  return { "--line-index": lineIndex } as CSSProperties;
}

export default WaitlistConfirmation;
