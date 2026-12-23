type ArchitectureNodeProps = {
  logo: string;
  name: string;
  technologies: string;
  note?: string;
  position: string;
  isActive: boolean;
};

function ArchitectureNode({
  logo,
  name,
  technologies,
  note,
  position,
  isActive,
}: ArchitectureNodeProps) {
  return (
    <li
      className={`relative rounded-3xl border p-4.5 transition duration-400 lg:absolute lg:min-h-35 lg:w-55 ${position} ${
        isActive
          ? "border-brand-subtle bg-brand-surface-active lg:-translate-y-0.75"
          : "border-white/20 bg-brand-surface"
      }`}
    >
      <img src={logo} alt="" className="size-12" />
      <h3 className="mt-3 text-lg leading-6 font-semibold">{name}</h3>
      <p className="mt-1 text-sm text-white/80">{technologies}</p>
      {note && (
        <p className="mt-3 inline-block rounded-2xl bg-white/10 px-2.5 py-1 text-xs">
          {note}
        </p>
      )}
    </li>
  );
}

export default ArchitectureNode;
