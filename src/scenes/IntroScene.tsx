import { VideoCanvas } from "../components/Layout/VideoCanvas";
import { AnimatedTitle } from "../components/Text/AnimatedTitle";
import { AnimatedSubtitle } from "../components/Text/AnimatedSubtitle";
import type { IntroSceneData } from "../types/video";

type IntroSceneProps = {
  data: IntroSceneData;
};

export const IntroScene = ({ data }: IntroSceneProps) => {
  return (
    <VideoCanvas>
      <div className="flex h-full flex-col justify-center px-20">
        <AnimatedTitle>{data.title}</AnimatedTitle>
        <AnimatedSubtitle>{data.subtitle}</AnimatedSubtitle>
      </div>
    </VideoCanvas>
  );
};