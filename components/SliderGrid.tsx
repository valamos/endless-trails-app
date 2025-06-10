"use client";

import ImageSlider, { SlideItem, SlideInfo } from "./ImageSlider";

interface SliderGroup extends SlideInfo {
  items: SlideItem[];
}

interface SliderGridProps {
  groups: SliderGroup[];
  className?: string;
}

export default function SliderGrid({ groups, className }: SliderGridProps) {
  return (
    <div className={`container mx-auto grid gap-8 py-8 md:grid-cols-2 ${className ?? ""}`.trim()}>
      {groups.map((group, idx) => (
        <ImageSlider key={idx} {...group} />
      ))}
    </div>
  );
}
