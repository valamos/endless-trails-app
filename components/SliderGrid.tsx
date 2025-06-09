"use client";

import ImageSlider, { SlideItem } from "./ImageSlider";

interface SliderGridProps {
  groups: SlideItem[][];
}

export default function SliderGrid({ groups }: SliderGridProps) {
  return (
    <div className="container mx-auto grid gap-8 py-8 md:grid-cols-2">
      {groups.map((items, idx) => (
        <ImageSlider key={idx} items={items} />
      ))}
    </div>
  );
}
