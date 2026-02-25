import Image from "next/image";
import BikeCard from "../components/BikeCard";
import Link from "next/link";

const bikes = [
  {
    title: "Birch Hunters Grolar AWD Hunting Bike",
    description: "Fender's rack's included",
    price: "$3,299",
    src: "/images/Birch-Hunters-Bike.jpg",
  },
   {
    title: "Velotric Nomad 2 Step Thru",
    description: "",
    price: "$1,899",
    src: "/images/nomad-2-step-thru.jpg",
  },
  {
    title: "Velotric Nomad 2x Step Thru",
    description: "",
    price: "$2,399",
    src: "/images/nomad-2x-step-thru.jpg",
  }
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
          <Link
            href="/shop-new"
            className="mt-8 px-8 py-3 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors text-lg font-medium"
          >
            Shop Now
          </Link>
        </div>
      </div>

   <div className="relative mt-8">
        <Image
          src="/images/rentals.jpg"
          alt="Rentals ready for the weekend"
          width={1200}
          height={300}
          className="w-full h-[200px] sm:h-[300px] md:h-[400px] object-cover object-[center_28%]"
        />
        <div className="absolute inset-0 flex flex-col items-center justify-center bg-black/50 p-4">
          <p className="text-white text-lg sm:text-2xl font-semibold text-center">
            Birch Hunters Grolar AWD Hunting Bike
          </p>
          <br></br>
          <p className="text-white text-lg sm:text-2xl font-semibold text-center">
            Demo Model in stock ready to test ride
          </p>
          <p className="text-white text-lg sm:text-2xl font-semibold text-center">
            Get out now for shed hunting and the upcoming Turkey season
          </p>
          <p className="text-white text-lg sm:text-2xl font-semibold text-center">
            Cover more ground in silence.
          </p>
        </div>
      </div>

      <div className="w-full bg-gray-100">
        <section className="max-w-6xl mx-auto pt-8 pb-16 px-4 sm:px-6">
          <h2 className="text-2xl sm:text-3xl font-semibold mb-8 text-center text-black">
            Featured E-Bikes
          </h2>
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-6 sm:gap-8 justify-items-center mx-auto">
            {bikes.map((bike) => (
              <div key={bike.title} className="w-full max-w-sm">
                <BikeCard {...bike} />
              </div>
            ))}
          </div>
        </section>
      </div>

      <div className="w-full bg-white">
        <section className="max-w-6xl mx-auto py-12 px-4 sm:px-6">
          <h2 className="text-2xl sm:text-3xl font-semibold mb-10 text-center text-black">
            Local with a passion for E-Bikes
          </h2>
          <div className="flex flex-col lg:flex-row items-center gap-6 sm:gap-10">
            <div className="w-full lg:w-1/2">
              <Image
                src="/images/TUB-rotated-1.jpg"
                alt="About Endless Trails E-Bikes"
                width={600}
                height={500}
                className="w-full h-auto max-h-[400px] sm:max-h-[500px] object-contain rounded-lg"
              />
            </div>
            <div className="w-full lg:w-1/2">
              <p className="text-gray-600 text-base sm:text-lg leading-relaxed">
                I wasn’t always a biker—I enjoy the outdoors probably more than the average person (hunting, tending to my farm, working), 
                but I never found myself biking. As I age and my joints don’t work the way they used to, I find myself looking for alternative methods of exercising. 
                Enter: the E-bike.
              </p>
              <p className="text-gray-600 text-base sm:text-lg leading-relaxed mt-4">
                It can be used for so many thing—getting to work, hauling groceries, or my favorite way: riding to the beach. 
                Because it has several settings, you can use as much or as little assistance as needed. As one can imagine, the extra assistance meant my knees were thanking me. 
                E-biking changed my health and my life, and I want to share this same enrichment with the rest of my community.
              </p>
            </div>
          </div>
        </section>
      </div>
    </div>
  );
}