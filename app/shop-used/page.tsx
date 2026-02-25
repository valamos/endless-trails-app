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
      { src: "/images/Addmotor-1.jpeg" },
      { src: "/images/Addmotor-2.jpeg" },
      { src: "/images/Addmotor-3.jpeg"},
      { src: "/images/Addmotor-4.jpeg"}
    ],
    title: "Addmotor Fat Tire",
    description: [],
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
    ],
    price: "$899.99",
  }
];

export default function ShopUsed() {
  return (
    <div className="container mx-auto py-8">
      <h1 className="text-3xl font-semibold text-center">Shop Used Bikes</h1>
      <p className="text-center">Rad Rover Clearance - All bikes in stock $999</p>
      <SliderGrid groups={sliderGroups} />
    </div>
  );
}
