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
      { src: "/images/Birch-Hunters-Bike.jpg" },
    ],
    title: "Birch Hunters Grolar AWD Hunting Bike",
    description: ["Fender's rack's included"],
    price: "$3299",
  },
    {
    items: [
      { src: "/images/nomad-2-step-thru.jpg" },
    ],
    title: "Velotric Nomad 2 Step Thru",
    description: [],
    price: "$1899",
  },
    {
    items: [
      { src: "/images/nomad-2x-step-thru.jpg" },
    ],
    title: "Velotric Nomad 2x Step Thru",
    description: [],
    price: "$2399",
  },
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
  }
];

export default function ShopNew() {
  return (
    <div className="shop-newcontainer mx-auto py-8">
      <h1 className="text-3xl font-semibold text-center">Shop New Bikes</h1>
      <SliderGrid groups={sliderGroups} />
    </div>
  );
}
