type ArchitectureNodeProps = {
  logo: string;
  name: string;
  technologies: string;
  note?: string;
};

function ArchitectureNode({
  logo,
  name,
  technologies,
  note,
}: ArchitectureNodeProps) {
  return (
    <div className="rounded-3xl border border-white/20 bg-brand p-5">
      <img src={logo} alt="" className="size-12 rounded-xl bg-white p-1.5" />
      <h3 className="mt-4 text-xl font-semibold">{name}</h3>
      <p className="mt-1 text-white/80">{technologies}</p>
      {note && <p className="mt-3 text-sm text-brand-subtle">{note}</p>}
    </div>
  );
}

export default ArchitectureNode;
