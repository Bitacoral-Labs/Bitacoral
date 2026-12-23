type ArchitectureNodeProps = {
  logo: string;
  name: string;
  technologies: string;
  note?: string;
  isActive: boolean;
};

function ArchitectureNode({
  logo,
  name,
  technologies,
  note,
  isActive,
}: ArchitectureNodeProps) {
  return (
    <div
      className={`rounded-3xl border bg-brand p-5 transition duration-500 ${
        isActive
          ? "-translate-y-1 border-brand-subtle ring-2 ring-brand-subtle"
          : "border-white/20"
      }`}
    >
      <img src={logo} alt="" className="size-12 rounded-xl bg-white p-1.5" />
      <h3 className="mt-4 text-xl font-semibold">{name}</h3>
      <p className="mt-1 text-white/80">{technologies}</p>
      {note && <p className="mt-3 text-sm text-brand-subtle">{note}</p>}
    </div>
  );
}

export default ArchitectureNode;
