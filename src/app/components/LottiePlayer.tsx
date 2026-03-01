import { Player } from "@lottiefiles/react-lottie-player";
import { PlayerEvent } from "@lottiefiles/react-lottie-player";
import { useState } from "react";
import React from "react";
interface LottiePlayerProps {
  src: string;
  className?: string;
  loop?: boolean;
  autoplay?: boolean;
  style?: React.CSSProperties;
}

export function LottiePlayer({
  src,
  className = "",
  loop = true,
  autoplay = true,
  style,
}: LottiePlayerProps) {
  const [hasError, setHasError] = useState(false);

  if (hasError) return null;

  return (
    <Player
      autoplay={autoplay}
      loop={loop}
      src={src}
      className={className}
      style={{ ...style }}
      onEvent={(e) => {
        if (e === PlayerEvent.Error) setHasError(true);
      }}
    />
  );
}
