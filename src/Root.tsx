import { Composition } from "remotion";
import { MainVideo } from "./compositions/MainVideo";
import { defaultVideoData } from "./data/videoData";
import "./style.css";

export const RemotionRoot: React.FC = () => {
  return (
    <Composition
      id="MainVideo"
      component={MainVideo}
      durationInFrames={180}
      fps={30}
      width={1080}
      height={1920}
      defaultProps={defaultVideoData}
    />
  );
};