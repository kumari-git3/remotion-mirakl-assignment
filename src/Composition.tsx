import { Composition } from "remotion";
import { Template } from "./template";

export const MyComposition = () => {
  return (
    <Composition
      id="MyComp"
      component={Template}
      durationInFrames={1957}
      fps={30}
      width={1920}
      height={1080}
    />
  );
};