import Image from "next/image";

export default function Home() {
  return (
    <div className="text-center">
      <Image src="/banner.svg" alt="Banner" width={1200} height={300} className="w-full" />
      <h1 className="text-2xl mt-8">Welcome to Endless Trails</h1>
      <p className="mt-4">Discover amazing bike trails around the world.</p>
    </div>
  );
}
