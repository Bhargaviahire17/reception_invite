import { cn } from "@/lib/utils";
import { roundSvgValue } from "@/lib/svg";

interface MandalaProps {
  className?: string;
  size?: number;
  color?: string;
}

export default function Mandala({
  className,
  size = 200,
  color = "currentColor",
}: MandalaProps) {
  const c = 200;
  const petals8 = Array.from({ length: 8 });
  const petals16 = Array.from({ length: 16 });

  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 400 400"
      fill="none"
      aria-hidden="true"
      className={cn(className)}
    >
      <defs>
        <radialGradient id="mandalaGrad" cx="50%" cy="50%" r="50%">
          <stop offset="0%" stopColor={color} stopOpacity="0.55" />
          <stop offset="100%" stopColor={color} stopOpacity="0.08" />
        </radialGradient>
      </defs>

      {/* Outer rings */}
      <circle cx={c} cy={c} r="195" stroke={color} strokeWidth="1.2" strokeOpacity="0.25" />
      <circle cx={c} cy={c} r="188" stroke={color} strokeWidth="0.6" strokeOpacity="0.18" />
      <circle cx={c} cy={c} r="170" stroke={color} strokeWidth="1" strokeOpacity="0.3" />
      <circle cx={c} cy={c} r="155" stroke={color} strokeWidth="0.6" strokeOpacity="0.2" />
      <circle cx={c} cy={c} r="138" stroke={color} strokeWidth="1" strokeOpacity="0.3" />
      <circle cx={c} cy={c} r="118" stroke={color} strokeWidth="0.6" strokeOpacity="0.2" />
      <circle cx={c} cy={c} r="100" stroke={color} strokeWidth="1" strokeOpacity="0.35" />
      <circle cx={c} cy={c} r="80"  stroke={color} strokeWidth="0.6" strokeOpacity="0.25" />
      <circle cx={c} cy={c} r="60"  stroke={color} strokeWidth="1" strokeOpacity="0.35" />
      <circle cx={c} cy={c} r="40"  stroke={color} strokeWidth="0.8" strokeOpacity="0.3" />
      <circle cx={c} cy={c} r="20"  stroke={color} strokeWidth="1" strokeOpacity="0.4" />
      <circle cx={c} cy={c} r="8"   fill={color} fillOpacity="0.35" />

      {/* 16 radial spokes */}
      {petals16.map((_, i) => {
        const angle = (i * 360) / 16;
        const rad = (angle * Math.PI) / 180;
        const x1 = roundSvgValue(c + 20 * Math.cos(rad));
        const y1 = roundSvgValue(c + 20 * Math.sin(rad));
        const x2 = roundSvgValue(c + 195 * Math.cos(rad));
        const y2 = roundSvgValue(c + 195 * Math.sin(rad));
        return <line key={i} x1={x1} y1={y1} x2={x2} y2={y2} stroke={color} strokeWidth="0.5" strokeOpacity="0.2" />;
      })}

      {/* Outer lotus petals (8) at r=170 */}
      {petals8.map((_, i) => {
        const angle = (i * 360) / 8;
        const rad = (angle * Math.PI) / 180;
        const cx2 = roundSvgValue(c + 155 * Math.cos(rad));
        const cy2 = roundSvgValue(c + 155 * Math.sin(rad));
        return (
          <ellipse
            key={i}
            cx={cx2} cy={cy2}
            rx="14" ry="22"
            transform={`rotate(${roundSvgValue(angle)}, ${cx2}, ${cy2})`}
            stroke={color} strokeWidth="0.8" strokeOpacity="0.35"
            fill={color} fillOpacity="0.06"
          />
        );
      })}

      {/* Mid lotus petals (8) at r=118 */}
      {petals8.map((_, i) => {
        const angle = (i * 360) / 8 + 22.5;
        const rad = (angle * Math.PI) / 180;
        const cx2 = roundSvgValue(c + 105 * Math.cos(rad));
        const cy2 = roundSvgValue(c + 105 * Math.sin(rad));
        return (
          <ellipse
            key={i}
            cx={cx2} cy={cy2}
            rx="10" ry="18"
            transform={`rotate(${roundSvgValue(angle)}, ${cx2}, ${cy2})`}
            stroke={color} strokeWidth="0.8" strokeOpacity="0.35"
            fill={color} fillOpacity="0.07"
          />
        );
      })}

      {/* Inner lotus petals (8) at r=60 */}
      {petals8.map((_, i) => {
        const angle = (i * 360) / 8;
        const rad = (angle * Math.PI) / 180;
        const cx2 = roundSvgValue(c + 52 * Math.cos(rad));
        const cy2 = roundSvgValue(c + 52 * Math.sin(rad));
        return (
          <ellipse
            key={i}
            cx={cx2} cy={cy2}
            rx="7" ry="13"
            transform={`rotate(${roundSvgValue(angle)}, ${cx2}, ${cy2})`}
            stroke={color} strokeWidth="0.8" strokeOpacity="0.4"
            fill={color} fillOpacity="0.1"
          />
        );
      })}

      {/* Diamond ornaments at r=138 (16 points) */}
      {petals16.map((_, i) => {
        const angle = (i * 360) / 16 + 11.25;
        const rad = (angle * Math.PI) / 180;
        const cx2 = roundSvgValue(c + 138 * Math.cos(rad));
        const cy2 = roundSvgValue(c + 138 * Math.sin(rad));
        return (
          <rect
            key={i}
            x={roundSvgValue(cx2 - 3)} y={roundSvgValue(cy2 - 3)}
            width="6" height="6"
            transform={`rotate(${roundSvgValue(angle + 45)}, ${cx2}, ${cy2})`}
            fill={color} fillOpacity="0.3"
          />
        );
      })}

      {/* Dot ornaments at r=80 (16 points) */}
      {petals16.map((_, i) => {
        const angle = (i * 360) / 16;
        const rad = (angle * Math.PI) / 180;
        const cx2 = roundSvgValue(c + 80 * Math.cos(rad));
        const cy2 = roundSvgValue(c + 80 * Math.sin(rad));
        return <circle key={i} cx={cx2} cy={cy2} r="2.5" fill={color} fillOpacity="0.3" />;
      })}

      {/* Decorative arc segments between outer petals */}
      {petals8.map((_, i) => {
        const a1 = ((i * 360) / 8 - 15) * (Math.PI / 180);
        const a2 = ((i * 360) / 8 + 15) * (Math.PI / 180);
        const r = 188;
        const x1 = roundSvgValue(c + r * Math.cos(a1));
        const y1 = roundSvgValue(c + r * Math.sin(a1));
        const x2 = roundSvgValue(c + r * Math.cos(a2));
        const y2 = roundSvgValue(c + r * Math.sin(a2));
        return (
          <path
            key={i}
            d={`M ${x1} ${y1} A ${roundSvgValue(r)} ${roundSvgValue(r)} 0 0 1 ${x2} ${y2}`}
            stroke={color} strokeWidth="2" strokeOpacity="0.3" fill="none"
          />
        );
      })}
    </svg>
  );
}
