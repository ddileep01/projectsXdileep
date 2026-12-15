/** A ring of `n` ellipse petals around (x, y), used by the reel thumbnails and invitation cards. */
export default function Petals({
  x,
  y,
  r,
  n,
  color,
  className,
}: {
  x: number;
  y: number;
  r: number;
  n: number;
  color: string;
  className?: string;
}) {
  return (
    <g className={className}>
      {Array.from({ length: n }, (_, i) => (
        <ellipse
          key={i}
          cx={x}
          cy={y - r * 0.62}
          rx={r * 0.2}
          ry={r * 0.38}
          fill={color}
          transform={`rotate(${(i * 360) / n} ${x} ${y})`}
        />
      ))}
    </g>
  );
}
