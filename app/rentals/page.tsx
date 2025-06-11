import SliderGrid from "../../components/SliderGrid";
import type { SlideItem, SlideInfo } from "../../components/ImageSlider";

interface SliderGroup extends SlideInfo {
  items: SlideItem[];
}

const sliderGroups: SliderGroup[] = [
  {
    items: [
      { src: "/images/IMG_0590-773x1024.jpg" },
      { src: "/images/IMG_0591-772x1024.jpg" },
      { src: "/images/IMG_0650.jpg" },
      { src: "/images/IMG_0651.jpg" },
    ],
    title: "Rental Rates",
    description: [
      "$20 an hour",
      "$50 for 4 hours (Most Popular)",
      "$80 for 8 hours",
      "Must be 16 or older",
    ],
    price: "",
  },
];

export default function Rentals() {
  return (
    <div className="container mx-auto py-8">
      <h1 className="text-3xl font-semibold text-center">Rentals</h1>
      <SliderGrid groups={sliderGroups} />
    </div>
  );
}
