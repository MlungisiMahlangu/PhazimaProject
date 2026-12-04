import { cn } from "@/lib/utils";
import { logoPalette } from "@/components/brand/logo-colors";
import { LOGO_MARK } from "@/components/brand/logo-geometry";

type LogoMarkProps = {
  className?: string;
  onDark?: boolean;
  /** Accessible name. Omit for decorative use. */
  title?: string;
};

/**
 * Icon-only mark: node, three phase conductors and the brown earth symbol.
 * Used for favicons and tight spots; the lockups in `LogoLockup.tsx` add the name.
 */
export function LogoMark({ className, onDark = false, title }: LogoMarkProps) {
  const p = logoPalette(onDark);

  return (
    <svg
      viewBox={LOGO_MARK.viewBox}
      role={title ? "img" : undefined}
      aria-hidden={title ? undefined : true}
      focusable="false"
      className={cn("shrink-0", className)}
      fill="none"
    >
      {title ? <title>{title}</title> : null}
      <g
        strokeLinecap="round"
        strokeLinejoin="round"
        strokeWidth={LOGO_MARK.strokeWidth}
        stroke={p.line}
        fill="none"
      >
        <path
          d={`M${LOGO_MARK.line.x1} ${LOGO_MARK.line.y}H${LOGO_MARK.line.x2}`}
          pathLength={1}
          className="logo-draw-line"
        />
        <path
          d={`M${LOGO_MARK.node.x} ${LOGO_MARK.earth.stemFromY}V${LOGO_MARK.earth.stemToY}`}
          stroke={p.earth}
        />
        {LOGO_MARK.earth.bars.map((bar) => (
          <path
            key={bar.y}
            d={`M${LOGO_MARK.node.x - bar.width / 2} ${bar.y}H${LOGO_MARK.node.x + bar.width / 2}`}
            stroke={p.earth}
          />
        ))}
        {LOGO_MARK.wires.map((wire) => (
          <path
            key={wire.color}
            d={`M${wire.from[0]} ${wire.from[1]}L${wire.to[0]} ${wire.to[1]}`}
            stroke={p[wire.color]}
            fill="none"
          />
        ))}
      </g>
      <circle cx={LOGO_MARK.node.x} cy={LOGO_MARK.node.y} r={LOGO_MARK.node.r} fill={p.line} />
      {LOGO_MARK.wires.map((wire) => (
        <circle
          key={wire.color}
          cx={wire.to[0]}
          cy={wire.to[1]}
          r={wire.dotRadius}
          fill={p[wire.color]}
          className="logo-draw-dot"
        />
      ))}
    </svg>
  );
}
