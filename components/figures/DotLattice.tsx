/** The koi are drawn on a hexagonal lattice of dots; project data uses the same one. */

const ROW_HEIGHT = Math.sqrt(3) / 2;
const RADIUS = 0.34;

export interface Mark {
  index: number;
  kind: "accent" | "ink" | "ring";
}

export default function DotLattice({
  count,
  columns,
  marks,
  markRadius = RADIUS,
  label,
  className,
}: {
  count: number;
  columns: number;
  marks: Mark[];
  markRadius?: number;
  label: string;
  className?: string;
}) {
  const rows = Math.ceil(count / columns);
  const place = (index: number) => {
    const row = Math.floor(index / columns);
    return {
      x: (index % columns) + 0.5 + (row % 2) * 0.5,
      y: row * ROW_HEIGHT + 0.5,
    };
  };

  return (
    <svg
      role="img"
      aria-label={label}
      viewBox={`0 0 ${columns + 0.5} ${(rows - 1) * ROW_HEIGHT + 1}`}
      className={className}
    >
      {/* Zero-length round dashes: one line per row instead of one node per dot */}
      <g
        stroke="var(--dot)"
        strokeWidth={RADIUS * 2}
        strokeLinecap="round"
        strokeDasharray="0 1"
      >
        {Array.from({ length: rows }, (_, row) => {
          const start = place(row * columns);
          const dots = Math.min(columns, count - row * columns);
          return (
            <line
              key={row}
              x1={start.x}
              x2={start.x + dots - 1 + 0.01}
              y1={start.y}
              y2={start.y}
            />
          );
        })}
      </g>
      {marks.map(({ index, kind }) => {
        const { x, y } = place(index);
        return (
          <g key={index}>
            {/* Clears the resting dot underneath */}
            <circle cx={x} cy={y} r={markRadius + 0.08} fill="white" />
            {kind === "ring" ? (
              <circle
                cx={x}
                cy={y}
                r={markRadius - 0.06}
                fill="white"
                stroke="var(--foreground)"
                strokeWidth={0.12}
              />
            ) : (
              <circle
                cx={x}
                cy={y}
                r={markRadius}
                fill={kind === "ink" ? "var(--foreground)" : "var(--custom)"}
              />
            )}
          </g>
        );
      })}
    </svg>
  );
}
