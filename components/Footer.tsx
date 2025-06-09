import Image from "next/image";

export default function Footer() {
  return (
    <footer className="bg-gray-100 text-gray-800 py-6">
      <div className="container mx-auto px-4 flex flex-col gap-6 md:flex-row md:justify-between md:items-center">
        <div className="text-center md:text-left">
          <h2 className="text-base font-semibold mb-2 sm:text-lg">Contact Us</h2>
          <p className="text-sm sm:text-base">123 Mountain Road</p>
          <p className="text-sm sm:text-base">Hiking Town, USA</p>
          <p className="text-sm sm:text-base">contact@example.com</p>
        </div>
        <div className="flex flex-col items-center">
          <Image 
            src="/logo.png" 
            alt="E-Bike" 
            width={80} 
            height={80} 
            className="sm:w-24 sm:h-24"
          />
          <p className="mt-2 text-sm text-center sm:text-base">
            Discover the latest electric bikes
          </p>
        </div>
      </div>
    </footer>
  );
}