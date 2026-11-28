// Metro resolves an imported image to an asset reference `Image` accepts.
declare module "*.png" {
  import type { ImageSourcePropType } from "react-native";

  const source: ImageSourcePropType;
  export default source;
}
