import Image from "next/image";

interface BikeCardProps {
  src: string;
  title: string;
  description: string;
  price: string;
}

export default function BikeCard({ src, title, description, price }: BikeCardProps) {
  return (
    <div className="bg-gray-100 rounded-lg shadow-lg overflow-hidden flex flex-col">
      <div className="relative w-full h-48 sm:h-64">
        <Image
          src={src}
          alt={title}
          fill
          className="object-contain p-2 sm:p-4"
          sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
        />
      </div>
      <div className="p-4 flex flex-col">
        <h4 className="text-md sm:text-md font-semibold mb-1 text-gray-900">
          {title}
        </h4>
        <p className="text-sm sm:text-base text-gray-800 mb-2 flex-grow">
          {description}
        </p>
        <p className="text-blue-700 font-semibold text-base sm:text-lg">
          {price}
        </p>
      </div>
    </div>
  );
}