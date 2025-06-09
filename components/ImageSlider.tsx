"use client";

import { useState } from "react";
import Image from "next/image";

export interface SlideItem {
  src: string;
  title?: string;
  description?: string;
  price?: string;
}

interface ImageSliderProps {
  items: SlideItem[];
}

export default function ImageSlider({ items }: ImageSliderProps) {
  const [index, setIndex] = useState(0);

  const prev = () => setIndex((index - 1 + items.length) % items.length);
  const next = () => setIndex((index + 1) % items.length);

  const { src, title, description, price } = items[index];

  return (
    <div className="relative max-w-xl mx-auto">
      <div className="overflow-hidden rounded-lg">
        <Image
          src={src}
          alt={title || "slide"}
          width={800}
          height={400}
          className="w-full h-64 object-cover"
        />
      </div>
      <div className="text-center mt-4">
        {title && <h3 className="text-lg font-semibold">{title}</h3>}
        {description && (
          <p className="text-sm text-gray-700 dark:text-gray-300">
            {description}
          </p>
        )}
        {price && <p className="text-blue-600 font-semibold mt-2">{price}</p>}
      </div>
      <button
        onClick={prev}
        className="absolute left-0 top-1/2 -translate-y-1/2 bg-white/70 p-2 rounded-full"
        aria-label="Previous slide"
      >
        ←
      </button>
      <button
        onClick={next}
        className="absolute right-0 top-1/2 -translate-y-1/2 bg-white/70 p-2 rounded-full"
        aria-label="Next slide"
      >
        →
      </button>
    </div>
  );
}
