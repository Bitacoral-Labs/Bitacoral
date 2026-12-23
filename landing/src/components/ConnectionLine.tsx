import type { DataDirection } from "../content/architectureTour";

const animationByDirection: Record<DataDirection, string> = {
  forward: "animate-travel-forward",
  backward: "animate-travel-backward",
};

type ConnectionLineProps = {
  dataDirection?: DataDirection;
};

function ConnectionLine({ dataDirection }: ConnectionLineProps) {
  return (
    <div
      aria-hidden="true"
      className="relative mx-auto h-8 border-l-2 border-dashed border-brand-subtle/50 lg:mx-0 lg:h-0 lg:w-full lg:border-t-2 lg:border-l-0"
    >
      {dataDirection && (
        <span
          className={`absolute size-3 -translate-1/2 rounded-full bg-brand-subtle opacity-0 ${animationByDirection[dataDirection]}`}
        />
      )}
    </div>
  );
}

export default ConnectionLine;
