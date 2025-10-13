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
      { src: "/images/radside-768x1024.jpg" },
      { src: "/images/radright-768x1024.jpg" },
      { src: "/images/radleft.jpg" },
      { src: "/images/radcargocontroller.jpg" },
    ],
    title: "Rad Cargo",
    description: [
      "Under 1000 miles",
      "Rear safety seat for the kids/grandkids",
      "Rear view mirror",
    ],
    price: "$999.99",
  },
  {
    items: [
      { src: "/images/Juiced-cross-768x1024.jpg" },
    ],
    title: "Juiced CrossCurrent X",
    description: [
      "Only 27 miles",
      "Dual mirrors",
      "Rear rack",
      "Color: Silver",
    ],
    price: "$1499.99",
  },
  {
    items: [
      { src: "/images/PI1-rotated-1-768x1024.jpg" },
      { src: "/images/pi2-rotated-1-768x1024.jpg" },
    ],
    title: "Pedego Interceptor",
    description: [
      "75 Miles",
    ],
    price: "$1499.99",
  },
  {
    items: [
      { src: "/images/RC1-rotated-1-768x1024.jpg" },
      { src: "/images/RC2-rotated-1-768x1024.jpg" },
    ],
    title: "Rad City",
    description: [
      "New Controller",
    ],
    price: "$999.99",
  },
  {
    items: [
      { src: "/images/Trike Corner.jpg" },
      { src: "/images/Trike Side.jpg" },
      { src: "/images/Trike Controller.jpg"}
    ],
    title: "Lectric XP Trike",
    description: [
      "453 miles",
      "Dual mirrors",
      "Front and Rear rack",
      "Color: Grey",
      "I love Farren Most,"
    ],
    price: "$999.99",
  },
];

export default function ShopUsed() {
  return (
    <div className="container mx-auto py-8">
      <h1 className="text-3xl font-semibold text-center">Shop Used Bikes</h1>
      <SliderGrid groups={sliderGroups} />
    </div>
  );
}
