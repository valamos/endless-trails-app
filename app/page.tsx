import Image from "next/image";
import BikeCard from "../components/BikeCard";

const bikes = [
  {
    title: "Trail Blazer 3000",
    description: "A reliable e-bike for everyday adventures.",
    price: "$2,499",
    src: "/images/Aventure-black3-1024x682.jpg",
  },
  {
    title: "City Cruiser Pro",
    description: "Navigate urban streets with ease and style.",
    price: "$1,999",
    src: "/images/Aventure-black3-1024x682.jpg",
  },
  {
    title: "Mountain Master X",
    description: "Conquer tough terrains with powerful motors.",
    price: "$2,899",
    src: "/images/Aventure-black3-1024x682.jpg",
  },
];

export default function Home() {
  return (
    <div>
      <div className="relative text-center">
        <Image
          src="/banner.jpg"
          alt="Banner"
          width={1200}
          height={200}
          className="w-full h-48 object-cover sm:h-64"
        />
        <div className="absolute inset-0 flex flex-col items-center justify-center text-gray-800 bg-white/50 p-4">
          <h1 className="text-4xl font-bold">Welcome to Endless Trails E-Bikes</h1>
          <p className="mt-2 text-lg">Find your perfect electric ride today.</p>
          <button className="mt-4 px-6 py-2 bg-blue-500 text-white rounded">Shop Now</button>
        </div>
      </div>

      <section className="max-w-5xl mx-auto py-12">
        <h2 className="text-xl font-semibold mb-6 text-center">Featured E-Bikes</h2>
        <div className="grid md:grid-cols-3 gap-6">
          {bikes.map((bike) => (
            <BikeCard key={bike.title} {...bike} />
          ))}
        </div>
      </section>
    </div>
  );
}

