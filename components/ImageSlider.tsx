"use client";

import { useState, useEffect } from "react";
import Image from "next/image";
import Link from "next/link";

export interface SlideItem {
  src: string;
}

export interface SlideInfo {
  /**
   * Title of the product displayed below the slider.
   */
  title?: string;
  /**
   * Description text. Use a string for simple paragraphs or an array of
   * strings to display bullet points.
   */
  description?: string | string[];
  /** Price shown under the description. */
  price?: string;
  /** Display purchase link below the price when true. */
  showPurchaseLink?: boolean;
}

interface ImageSliderProps extends SlideInfo {
  /** Array of images to cycle through. */
  items: SlideItem[];
}

export default function ImageSlider({ items, title, description, price, showPurchaseLink }: ImageSliderProps) {
  const [index, setIndex] = useState(0);

  useEffect(() => {
    if (items.length <= 1) return;

    const timer = setInterval(() => {
      setIndex((i) => (i + 1) % items.length);
    }, 3000);

    return () => clearInterval(timer);
  }, [items.length]);

  const prev = () => setIndex((index - 1 + items.length) % items.length);
  const next = () => setIndex((index + 1) % items.length);

  const { src } = items[index];

  return (
    <div className="w-full max-w-[90vw] sm:max-w-[600px] mx-auto bg-gray-100 text-black p-4 rounded-lg shadow-lg">
      <div className="flex items-center">
        {items.length > 1 && (
          <button
            onClick={prev}
            className="p-2 rounded-full hover:bg-gray-200 transition-colors"
            aria-label="Previous slide"
          >
            <svg
              className="w-6 h-6 sm:w-8 sm:h-8"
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
        )}
        <div className="relative flex-grow h-[50vw] sm:h-[35vw] md:h-[30vw] max-h-[40vh] overflow-hidden rounded-lg mx-2 sm:mx-4">
          <Image
            src={src}
            alt={title || "slide"}
            fill
            sizes="(max-width: 640px) 90vw, 600px"
            className="object-contain w-full h-full"
            priority
          />
        </div>
        {items.length > 1 && (
          <button
            onClick={next}
            className="p-2 rounded-full hover:bg-gray-200 transition-colors"
            aria-label="Next slide"
          >
            <svg
              className="w-6 h-6 sm:w-8 sm:h-8"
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
        )}
      </div>
      <div className="mt-4 text-center mb-6">
        {title && (
          <h3 className="text-base sm:text-lg md:text-xl font-semibold mt-2">
            {title}
          </h3>
        )}
        {typeof description === "string" && (
          <p className="text-xs sm:text-sm md:text-base mt-2 whitespace-pre-line">
            {description}
          </p>
        )}
        {Array.isArray(description) && (
          <ul className="text-xs sm:text-sm md:text-base mt-2 list-disc list-inside text-left inline-block">
            {description.map((line, idx) => (
              <li key={idx}>{line}</li>
            ))}
          </ul>
        )}
        {price && (
          <p className="text-blue-700 font-semibold mt-2 text-sm sm:text-base">
            {price}
          </p>
        )}
        {showPurchaseLink && (
          <div className="mt-4">
            <Link
              href="/contact"
              className="inline-block px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors text-sm sm:text-base"
            >
              Click for Purchasing Options
            </Link>
          </div>
        )}
      </div>
    </div>
  );
}
