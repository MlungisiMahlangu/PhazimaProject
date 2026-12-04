import { cn } from "@/lib/utils";
import { logoPalette } from "@/components/brand/logo-colors";
import {
  LOGO_COMPACT,
  LOGO_FULL,
  type LockupGeometry,
} from "@/components/brand/logo-geometry";

type LockupProps = {
  onDark?: boolean;
  className?: string;
  /** Accessible name. Omit for a decorative duplicate. */
  title?: string;
  /** Subtle line-draw on first paint; CSS disables it under reduced motion. */
  drawIn?: boolean;
};

function LockupSvg({
  geometry,
  onDark = false,
  className,
  title,
  drawIn = false,
}: LockupProps & { geometry: LockupGeometry }) {
  const p = logoPalette(onDark);
  const { line, leftDot, node, wires, earth, name, subtitle, strokeWidth } = geometry;

  return (
    <svg
      viewBox={geometry.viewBox}
      role={title ? "img" : undefined}
      aria-hidden={title ? undefined : true}
      focusable="false"
      className={cn("h-full w-auto shrink-0", className)}
    >
      {title ? <title>{title}</title> : null}

      <g fill="none" strokeLinecap="round" strokeLinejoin="round">
        <path
          d={`M${line.x1} ${line.y}H${line.x2}`}
          stroke={p.line}
          strokeWidth={strokeWidth}
          pathLength={1}
          className={drawIn ? "logo-draw-line" : undefined}
        />
        <path
          d={`M${node.x} ${earth.stemFromY}V${earth.stemToY}`}
          stroke={p.earth}
          strokeWidth={earth.strokeWidth}
        />
        {earth.bars.map((bar) => (
          <path
            key={bar.y}
            d={`M${node.x - bar.width / 2} ${bar.y}H${node.x + bar.width / 2}`}
            stroke={p.earth}
            strokeWidth={earth.strokeWidth}
          />
        ))}
        {wires.map((wire) => (
          <path
            key={wire.color}
            d={`M${wire.from[0]} ${wire.from[1]}L${wire.to[0]} ${wire.to[1]}`}
            stroke={p[wire.color]}
            strokeWidth={strokeWidth}
          />
        ))}
      </g>

      <circle cx={leftDot.x} cy={leftDot.y} r={leftDot.r} fill={p.line} />
      <circle cx={node.x} cy={node.y} r={node.r} fill={p.line} />
      {wires.map((wire) => (
        <circle
          key={wire.color}
          cx={wire.to[0]}
          cy={wire.to[1]}
          r={wire.dotRadius}
          fill={p[wire.color]}
          className={drawIn ? "logo-draw-dot" : undefined}
        />
      ))}

      <text
        x={name.x}
        y={name.y}
        fontSize={name.size}
        fontWeight={name.weight}
        fill={p.name}
        textLength={name.length}
        lengthAdjust="spacing"
        style={{ fontFamily: "var(--font-wordmark)" }}
      >
        {name.text}
      </text>

      {subtitle ? (
        <text
          x={subtitle.x}
          y={subtitle.y}
          fontSize={subtitle.size}
          fontWeight={subtitle.weight}
          fill={p.name}
          textLength={subtitle.length}
          lengthAdjust="spacing"
          style={{
            fontFamily: "var(--font-wordmark)",
            letterSpacing: "0.18em",
          }}
        >
          {subtitle.text}
        </text>
      ) : null}
    </svg>
  );
}

export function LogoFull(props: LockupProps) {
  return <LockupSvg geometry={LOGO_FULL} {...props} />;
}

export function LogoCompact(props: LockupProps) {
  return <LockupSvg geometry={LOGO_COMPACT} {...props} />;
}
