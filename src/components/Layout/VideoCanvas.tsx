import type { ReactNode } from "react";
import { AbsoluteFill } from "remotion";

type VideoCanvasProps = {
  children: ReactNode;
};

export const VideoCanvas = ({ children }: VideoCanvasProps) => {
  return (
    <AbsoluteFill className="relative overflow-hidden bg-neutral-950 text-white">
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_35%,#2a2a2a_0%,#111_38%,#050505_100%)]" />
      <div className="absolute inset-0 bg-black/25" />

      <div className="relative z-10 h-full w-full">{children}</div>
    </AbsoluteFill>
  );
};