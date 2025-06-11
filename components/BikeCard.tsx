import Image from "next/image";
import Link from "next/link";

interface BikeCardProps {
  src: string;
  title: string;
  description: string;
  price: string;
  showPurchaseLink?: boolean;
}

export default function BikeCard({ src, title, description, price, showPurchaseLink }: BikeCardProps) {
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
        <h3 className="text-lg sm:text-xl font-semibold mb-1 text-gray-900">
          {title}
        </h3>
        <p className="text-sm sm:text-base text-gray-800 mb-2 flex-grow">
          {description}
        </p>
        <p className="text-blue-700 font-semibold text-base sm:text-lg">
          {price}
        </p>
        {showPurchaseLink && (
          <div className="mt-4">
            <Link
              href="/contact"
              className="inline-block px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors text-sm sm:text-base"
            >
              Click for Purchasing Options
            </Link>
          </div>
        )}
      </div>
    </div>
  );
}