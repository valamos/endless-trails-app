"use client";

import ImageSlider, { SlideItem, SlideInfo } from "./ImageSlider";

interface SliderGroup extends SlideInfo {
  items: SlideItem[];
}

interface SliderGridProps {
  groups: SliderGroup[];
}

export default function SliderGrid({ groups }: SliderGridProps) {
  const layoutClasses =
    groups.length === 1
      ? "flex justify-center py-8"
      : "grid gap-8 py-8 md:grid-cols-2";

  return (
    <div className={`container mx-auto ${layoutClasses}`}>
      {groups.map((group, idx) => (
        <ImageSlider key={idx} {...group} />
      ))}
    </div>
  );
}
