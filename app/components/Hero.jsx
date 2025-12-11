import { ChevronRight, Store } from "lucide-react";
import Image from "next/image";

export default function HeroSection() {
  return (
    <div className="w-full h-screen overflow-hidden">
      {/* Main Hero Section */}
      <div
        className="relative h-full flex items-center justify-center bg-cover bg-center bg-no-repeat"
        style={{ backgroundImage: "url('/ghero.jpg')" }}
      >
        {/* Overlay */}
        <div className="absolute inset-0 bg-black/40"></div>

        {/* Content */}
        <div className="relative z-10 flex flex-col items-center text-center px-6">
          {/* Center Image */}
          <Image
            src="/glogowhite.png" // <<--- CHANGE THIS TO YOUR IMAGE
            width={500}
            height={500}
            alt="Main Product"
          />

          {/* Button */}
          <button className="mt-10 cursor-pointer px-10 py-5 border border-white rounded-md  text-white font-bold text-lg flex items-center gap-3  transition-all duration-300 hover:gap-5">
            Acheter Maintenant
            <Store />
          </button>
        </div>

        {/* Decorative elements */}
        <div className="absolute top-0 right-0 w-96 h-96 bg-white/5 rounded-full blur-3xl"></div>
        <div className="absolute bottom-0 left-0 w-96 h-96 bg-white/5 rounded-full blur-3xl"></div>
      </div>
    </div>
  );
}
