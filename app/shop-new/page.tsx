import ImageSlider from "../../components/ImageSlider";

const items = [
  {
    src: "/images/Aventure-black3-1024x682.jpg",
    title: "Aventure Trail",
    description: "All-terrain e-bike built for exploration.",
    price: "$2,499",
  },
  {
    src: "/images/Discover2-ruby.jpg",
    title: "Discover 2",
    description: "Comfortable cruiser for city rides.",
    price: "$1,899",
  },
];

export default function ShopNew() {
  return (
    <div className="shop-new">
      <h1 className="text-2xl font-semibold mb-6 text-center">Shop New Bikes</h1>
      <div className="container mx-auto py-8">
        <ImageSlider items={items} />
      </div>
      <div className="container mx-auto py-8">
        <ImageSlider items={items} />
      </div>
    </div>
  );
}
