import Image from "next/image";

interface BikeCardProps {
  src: string;
  title: string;
  description: string;
  price: string;
}

export default function BikeCard({ src, title, description, price }: BikeCardProps) {
  return (
    <div className="bg-white dark:bg-gray-800 rounded-lg shadow-md overflow-hidden">
      <Image
        src={src}
        alt={title}
        width={500}
        height={300}
        className="w-full h-32 object-cover"
      />
      <div className="p-4">
        <h3 className="text-lg font-semibold mb-1">{title}</h3>
        <p className="text-sm text-gray-700 dark:text-gray-300 mb-2">{description}</p>
        <p className="text-blue-600 font-semibold">{price}</p>
      </div>
    </div>
  );
}

