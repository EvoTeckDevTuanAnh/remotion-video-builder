import { IntroScene } from "../scenes/IntroScene";
import type { MainVideoProps } from "../types/video";

export const MainVideo = ({ intro }: MainVideoProps) => {
  return <IntroScene data={intro} />;
};