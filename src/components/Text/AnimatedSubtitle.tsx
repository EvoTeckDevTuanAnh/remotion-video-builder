import { interpolate, useCurrentFrame } from "remotion";

type AnimatedSubtitleProps = {
  children: string;
};

export const AnimatedSubtitle = ({ children }: AnimatedSubtitleProps) => {
  const frame = useCurrentFrame();

  const opacity = interpolate(frame, [28, 50], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  const y = interpolate(frame, [28, 50], [40, 0], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  return (
    <p
      className="mt-10 max-w-[760px] text-[38px] font-medium leading-tight text-white/70"
      style={{
        opacity,
        transform: `translateY(${y}px)`,
      }}
    >
      {children}
    </p>
  );
};