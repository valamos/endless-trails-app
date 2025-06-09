import Image from "next/image";

export default function Footer() {
  return (
    <footer className="bg-gray-100 text-gray-800 py-8 mt-10">
      <div className="container mx-auto px-4 flex flex-col sm:flex-row justify-between items-center gap-4">
        <div>
          <h2 className="text-lg font-semibold mb-2">Contact Us</h2>
          <p>123 Mountain Road</p>
          <p>Hiking Town, USA</p>
          <p>contact@example.com</p>
        </div>
        <div className="flex flex-col items-center">
          <Image src="/footer-image.svg" alt="E-Bike" width={100} height={100} />
          <p className="mt-2 text-center">Discover the latest electric bikes</p>
        </div>
      </div>
    </footer>
  );
}
