import {
  connectionPaths,
  type ConnectionId,
} from "../content/architectureTour";

type ArchitectureConnectionsProps = {
  activeConnections: ConnectionId[];
};

function ArchitectureConnections({
  activeConnections,
}: ArchitectureConnectionsProps) {
  return (
    <svg
      viewBox="0 0 1080 440"
      aria-hidden="true"
      className="absolute inset-0 hidden fill-none lg:block"
    >
      {Object.values(connectionPaths).map((path) => (
        <path
          key={path}
          d={path}
          strokeDasharray="5 8"
          className="stroke-white/30 stroke-2"
        />
      ))}
      {activeConnections.map((connectionId) => (
        <path
          key={connectionId}
          d={connectionPaths[connectionId]}
          pathLength={1}
          className="draw-connection stroke-brand-subtle stroke-3"
        />
      ))}
    </svg>
  );
}

export default ArchitectureConnections;
