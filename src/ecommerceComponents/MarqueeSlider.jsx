import React from "react";
import { useAppConfig } from "../context/AppConfigContext";
import { VscDebugBreakpointLogUnverified } from "react-icons/vsc";
import Marquee from "./CategoryMarquee";

export default function MarqueeSlider() {
  const { config } = useAppConfig();
  const items = config?.[0]?.marquee1 || [];

  return (
    <Marquee texts={items} />
  );
}
