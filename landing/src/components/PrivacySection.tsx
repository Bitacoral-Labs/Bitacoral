import bankIcon from "../assets/icons/bank.svg";
import cloudOffIcon from "../assets/icons/cloud-off.svg";
import cloudUploadIcon from "../assets/icons/cloud-upload.svg";
import lockIcon from "../assets/icons/lock.svg";
import type {
  PrivacyBenefitId,
  PrivacyContent,
} from "../content/landingContent";
import SectionHeading from "./SectionHeading";

const iconByBenefit: Record<PrivacyBenefitId, string> = {
  offline: cloudOffIcon,
  bank: bankIcon,
  backup: cloudUploadIcon,
};

type PrivacySectionProps = {
  content: PrivacyContent;
};

function PrivacySection({ content }: PrivacySectionProps) {
  return (
    <section className="mx-auto max-w-6xl px-5 pb-20 md:pb-28">
      <div className="text-center">
        <SectionHeading label={content.label} title={content.title} />
      </div>
      <ul className="rise-on-scroll mt-12 delay-180 grid divide-y divide-line rounded-4xl border border-line bg-white md:grid-cols-3 md:divide-x md:divide-y-0">
        {content.benefits.map((benefit) => (
          <li key={benefit.id} className="p-7 md:p-9">
            <span className="inline-flex size-14 items-center justify-center rounded-full bg-brand-tint">
              <img src={iconByBenefit[benefit.id]} alt="" className="size-6" />
            </span>
            <h3 className="mt-6 text-2xl font-semibold">{benefit.title}</h3>
            <p className="mt-3 text-lg text-ink-muted">{benefit.description}</p>
          </li>
        ))}
      </ul>
      <p className="mt-6 flex items-center justify-center gap-2 text-ink-muted">
        <img src={lockIcon} alt="" className="size-6 shrink-0" />
        {content.securityNote}
      </p>
    </section>
  );
}

export default PrivacySection;
