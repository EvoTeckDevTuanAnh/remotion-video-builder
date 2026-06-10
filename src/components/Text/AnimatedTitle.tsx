import { interpolate, spring, useCurrentFrame, useVideoConfig } from "remotion";

type AnimatedTitleProps = {
  children: string;
};

export const AnimatedTitle = ({ children }: AnimatedTitleProps) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const entrance = spring({
    frame,
    fps,
    config: {
      damping: 18,
      stiffness: 90,
    },
  });

  const opacity = interpolate(frame, [0, 18], [0, 1], {
    extrapolateRight: "clamp",
  });

  return (
    <h1
      className="max-w-[900px] text-[86px] font-black uppercase leading-[0.95] tracking-[-0.06em]"
      style={{
        opacity,
        transform: `translateY(${(1 - entrance) * 80}px)`,
      }}
    >
      {children}
    </h1>
  );
};