import { SlideItem } from "../../components/ImageSlider";
import SliderGrid from "../../components/SliderGrid";

const sliderGroups: SlideItem[][] = [
  [
    {
      src: "/images/Aventure2-St-black1-768x512.jpg",
      title: "Aventure 2",
      description: [
        "Sturdy commuter e-bike",
        "Up to 60 mile range",
        "Class 3 (28 mph) capable",
      ],
      price: "$2,799",
    },
    {
      src: "/images/Aventure2-St-black2-768x512.jpg",
      title: "Aventure 2",
      description: "Sturdy commuter e-bike.\nLong range battery.",
      price: "$2,799",
    },
  ],
  [
    {
      src: "/images/Aventure2-St-black3-768x512.jpg",
      title: "Aventure 2",
      description: "Sturdy commuter e-bike.",
      price: "$2,799",
    },
    {
      src: "/images/Aventure2-St-black4-768x512.jpg",
      title: "Aventure 2",
      description: "Sturdy commuter e-bike.",
      price: "$2,799",
    },
  ],
  [
    {
      src: "/images/Discover2-ruby.jpg",
      title: "Discover 2",
      description: "Comfortable cruiser for city rides.",
      price: "$1,899",
    },
    {
      src: "/images/bluediscover-1-768x485.png",
      title: "Discover 2",
      description: "Comfortable cruiser for city rides.",
      price: "$1,899",
    },
  ],
  [
    {
      src: "/images/Aventure-black3-1024x682.jpg",
      title: "Aventure Trail",
      description: "All-terrain e-bike built for exploration.",
      price: "$2,499",
    },
    {
      src: "/images/Aventure2-camo1-768x512.jpg",
      title: "Aventure 2 Camo",
      description: "Trail-ready e-bike.",
      price: "$2,499",
    },
  ],
];

export default function ShopNew() {
  return (
    <div className="shop-new bg-white">
      <h1 className="text-2xl font-semibold text-center pt-8 text-black">Shop New Bikes</h1>
      <SliderGrid groups={sliderGroups} />
    </div>
  );
}
