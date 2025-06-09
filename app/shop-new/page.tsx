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
      { src: "/images/Aventure-black3-1024x682.jpg" }
    ],
    title: "Aventon Aventure",
    description: [
      "400 lbs Payload Capacity",
      "750W Power Motor",
      "28 Mph Top Speed",
      "Up to 45 Mile Range",
      "4″ Fat Tires",
      "iOS, Android Compatible",
      "Size: Large 5’11” – 6’4″",
      "Colors: Black, Green, Sand",
      "Free Extra Battery and Suspension Seat post!",
    ],
    price: "$1299.00",
  },
  {
    items: [
      { src: "/images/Discover2-ruby.jpg" },
    ],
    title: "Velotric Discover1 Plus",
    description: [
      "500W, 900W peak",
      "28 Mph Top Speed",
      "Up to 65 Mile Range",
      "Color: Silver",
    ],
    price: "$1,299.00",
  },
  {
    items: [
      { src: "/images/cart-768x1024.jpg" },
    ],
    title: "Eunorau Cargo Trailer",
    description: [
      "200 lbs Max Load",
      "Steel",
      "Weight: 27.8 lbs",
      "Color: Black",
    ],
    price: "$329.00",
  },
  {
    items: [
      { src: "/images/bluediscover-1-768x485.png" },
    ],
    title: "Velotric Discover 2",
    description: [
      "440 lbs Max Load",
      "500W Power Motor",
      "25 Mph Top Speed",
      "Up to 65 Mile Range",
      "Color: Gray",
    ],
    price: "$1899.00",
  },
  {
    items: [
      { src: "/images/forestst-1-768x461.png" },
      { src: "/images/greynomad-1-768x492.png" },
    ],
    title: "Velotric Nomad",
    description: [
      "440 lbs Max Load",
      "750W Power Motor",
      "25 Mph Top Speed",
      "Up to 55 Mile Range",
      "Fat Tires",
      "Color: Forest (step through) Gray (high step)",
    ],
    price: "$1599.00",
  },
  {
    items: [
      { src: "/images/Aventure-Step-sand-1-768x512.jpeg" },
      { src: "/images/Aventure-Step-sand-2-768x512.jpeg" },
      { src: "/images/Aventure-Step-sand-3-768x512.jpg" },
      { src: "/images/Aventure-Step-sand-4-768x512.jpg" },
      { src: "/images/Aventure-Step-sand-5-768x512.jpg" },
    ],
    title: "Aventure Step-Through Ebike",
    description: [
      "400 lbs Max Load",
      "750W Power Motor",
      "28 Mph Top Speed",
      "4″ Fat Tires",
      "iOS, Android Compatible",
      "Size: M/L 5’8″ – 6’2″",
      "Color: Sand",
    ],
    price: "$1,299.00",
  },
    {
    items: [
      { src: "/images/Aventure2-camo1-768x512.jpg" },
      { src: "/images/Aventure2-camo2-768x512.jpg" },
      { src: "/images/Aventure2-camo3-768x512.jpg" },
      { src: "/images/Aventure2-camo4-768x512.jpg" },
    ],
    title: "Aventure.2 Ebike",
    description: [
      "400 lbs Payload Capacity",
      "750W Power Motor",
      "28 Mph Top Speed",
      "Up to 60 Mile Range",
      "4″ Fat Tires",
      "iOS, Android Compatible",
      "Color: Camo (shown)",
    ],
    price: "$1,999.00",
  },
    {
    items: [
      { src: "/images/Aventure2-St-black1-768x512.jpg" },
      { src: "/images/Aventure2-St-black2-768x512.jpg" },
      { src: "/images/Aventure2-St-black3-768x512.jpg" },
      { src: "/images/Aventure2-St-black4-768x512.jpg" },
    ],
    title: "Aventure.2 Step Through Ebike",
    description: [
      "400 lbs Payload Capacity",
      "750W Power Motor",
      "28 Mph Top Speed",
      "Up to 60 Mile Range",
      "4″ Fat Tires",
      "iOS, Android Compatible",
      "Color: Black",
    ],
    price: "$1999.00",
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
