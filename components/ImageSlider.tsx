"use client";

import { useState, useEffect } from "react";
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

  useEffect(() => {
    const timer = setInterval(() => {
      setIndex((i) => (i + 1) % items.length);
    }, 3000);
    return () => clearInterval(timer);
  }, [items.length]);

  const prev = () => setIndex((index - 1 + items.length) % items.length);
  const next = () => setIndex((index + 1) % items.length);

  const { src, title, description, price } = items[index];

  return (
    <div className="w-[600px] mx-auto bg-black text-white p-2 rounded-lg">
      <div className="flex items-center">
        <button
          onClick={prev}
          className="p-2 rounded-full"
          aria-label="Previous slide"
        >
          <svg
            className="w-6 h-6"
            fill="none"
            stroke="currentColor"
            viewBox="0 0 24 24"
            xmlns="http://www.w3.org/2000/svg"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth={2}
              d="M15 19l-7-7 7-7"
            />
          </svg>
        </button>
        <div className="relative flex-grow h-[400px] overflow-hidden rounded-lg mx-2">
          <Image
            src={src}
            alt={title || "slide"}
            fill
            sizes="(max-width: 600px) 100vw, 600px"
            className="object-contain w-full h-full"
          />
        </div>
        <button
          onClick={next}
          className="p-2 rounded-full"
          aria-label="Next slide"
        >
          <svg
            className="w-6 h-6"
            fill="none"
            stroke="currentColor"
            viewBox="0 0 24 24"
            xmlns="http://www.w3.org/2000/svg"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth={2}
              d="M9 5l7 7-7 7"
            />
          </svg>
        </button>
      </div>
      <div className="mt-2 text-center">
        {title && <h3 className="text-lg font-semibold">{title}</h3>}
        {description && <p className="text-sm">{description}</p>}
        {price && <p className="text-blue-600 font-semibold mt-2">{price}</p>}
      </div>
    </div>
  );
}
