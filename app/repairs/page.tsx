export default function Repairs() {
  return (
    <div className="container mx-auto py-8">
      <h1 className="text-3xl font-semibold text-center mb-8">Repairs</h1>
      <div className="flex flex-col md:flex-row items-center gap-8">
        <div className="w-full md:w-1/2">
          <img
            src="/images/repairs.jpg"
            alt="Bike repair"
            className="w-full h-auto rounded-lg shadow-md"
          />
        </div>
        <div className="w-full md:w-1/2">
          <h2 className="text-2xl font-bold mb-4">Be ready to ride with Endless Trails Bike Repairs!</h2>
          <p className="text-gray-600 leading-relaxed">
            At Endless Trails E-bikes, we understand that a well-maintained bike is the key to a smooth, safe, and enjoyable ride. 
            Whether you’re a daily commuter, or a weekend warrior, we offer professional and reliable bike repair services that keep your wheels turning without a hitch.
          </p>
        </div>
      </div>
    </div>
  );
}