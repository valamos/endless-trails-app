import SliderGrid from "../../components/SliderGrid";
import type { SlideItem } from "../../components/ImageSlider";

interface SliderGroup {
  items: SlideItem[];
  title: string;
  description: string | string[];
  price: string;
}

const sliderGroups: SliderGroup[] = [
  {
    items: [
      { src: "/images/Aventure2-St-black1-768x512.jpg" },
      { src: "/images/Aventure2-St-black2-768x512.jpg" },
    ],
    title: "Aventure 2",
    description: [
      "Sturdy commuter e-bike",
      "Up to 60 mile range",
      "Class 3 (28 mph) capable",
    ],
    price: "$2,799",
  },
  {
    items: [
      { src: "/images/Aventure2-St-black3-768x512.jpg" },
      { src: "/images/Aventure2-St-black4-768x512.jpg" },
    ],
    title: "Aventure 2",
    description: "Sturdy commuter e-bike.",
    price: "$2,799",
  },
  {
    items: [
      { src: "/images/Discover2-ruby.jpg" },
      { src: "/images/bluediscover-1-768x485.png" },
    ],
    title: "Discover 2",
    description: "Comfortable cruiser for city rides.",
    price: "$1,899",
  },
  {
    items: [
      { src: "/images/Aventure-black3-1024x682.jpg" },
      { src: "/images/Aventure2-camo1-768x512.jpg" },
    ],
    title: "Aventure Trail",
    description: "All-terrain e-bike built for exploration.",
    price: "$2,499",
  },
];

export default function ShopNew() {
  return (
    <div className="shop-new bg-white">
      <h1 className="text-2xl font-semibold text-center pt-8 text-black">Shop New Bikes</h1>
      <SliderGrid groups={sliderGroups} />
    </div>
  );
}
