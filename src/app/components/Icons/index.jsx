import { Path, Rect, Svg } from "react-native-svg";

export const IconPlay = () => {
  return (
    <Svg width="12" height="15" viewBox="8 5 11 14" fill="none">
      <Path d="M8 5v14l11-7z" fill="#021123" />
    </Svg>
  );
};

export const IconPause = () => {
  return (
    <Svg width="12" height="15" viewBox="6 4 12 15" fill="none">
      <Rect x="6" y="4" width="4" height="15" rx="1.5" fill="#021123" />
      <Rect x="14" y="4" width="4" height="15" rx="1.5" fill="#021123" />
    </Svg>
  );
};
