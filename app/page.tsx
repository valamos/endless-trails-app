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
          height={400}
          className="w-full h-[300px] sm:h-[400px] md:h-[500px] object-cover"
          priority
        />
        <div className="absolute inset-0 flex flex-col items-center justify-center text-white bg-black/60 p-6 sm:p-8">
          <h1 className="text-3xl sm:text-5xl font-bold drop-shadow-lg">
            Welcome to Endless Trails E-Bikes
          </h1>
          <p className="mt-3 text-base sm:text-xl drop-shadow-md max-w-2xl">
            Find your perfect electric ride today.
          </p>
          <button className="mt-8 px-8 py-3 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors text-lg font-medium">
            Shop Now
          </button>
        </div>
      </div>

      <div className="w-full bg-[#e8e8e8]">
        <section className="max-w-6xl mx-auto pt-8 pb-16 px-4 sm:px-6">
          <h2 className="text-2xl sm:text-3xl font-semibold mb-8 text-center text-black">
            Featured E-Bikes
          </h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8">
            {bikes.map((bike) => (
              <BikeCard key={bike.title} {...bike} />
            ))}
          </div>
        </section>
      </div>
    </div>
  );
}