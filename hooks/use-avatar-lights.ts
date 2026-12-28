"use client";
import { useTiks } from "@rexa-developer/tiks/react";
import { useState } from "react";

type AvatarLights = "on" | "off";

export function useAvatarLights() {
  const [lights, setLights] = useState<AvatarLights>("on");
  const { toggle: tiksToggle } = useTiks();

  const toggleLights = () => {
    const nextLights: AvatarLights = lights === "off" ? "on" : "off";
    document.documentElement.dataset.avatarLights = nextLights;
    setLights(nextLights);
    tiksToggle(nextLights === "on");
  };

  return { toggleLights };
}
