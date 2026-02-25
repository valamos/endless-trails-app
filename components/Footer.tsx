import Image from "next/image";

export default function Footer() {
  return (
    <footer className="bg-gray-100 text-gray-800 py-6">
      <div className="container mx-auto px-4 flex flex-col gap-6 md:flex-row md:justify-between md:items-center">
        <div className="text-center md:text-left">
          <h2 className="text-base font-semibold mb-2 sm:text-lg">Location</h2>
          <p className="text-sm sm:text-base">
            <span>1199 Mountain View Dr</span>
            <br></br> 
            <span>Quakertown, PA 18951</span>
          </p>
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
          </p>
        </div>
      </div>
    </footer>
  );
}