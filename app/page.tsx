import Image from "next/image";
import Marquee from "react-fast-marquee";
import TinyHeader from "@/components/TinyHeader";
import HeroCarouselWrapper from "@/components/HeroCarouselWrapper";
import Link from "next/link";
import Navbar from "@/components/Navbar";
import WhyUs from "@/components/WhyUs";
import Testimonials from "@/components/Testimonials";
import CTA from "@/components/CTA";
import Footer from "@/components/Footer";
import wineImg from "@/assets/winePic.png"

export default function Home() {
  const products = [
    { id: 1, name: "Featured Red Wine", price: 18500, image: wineImg },
    { id: 2, name: "Featured White Wine", price: 17000, image: wineImg },
    { id: 3, name: "Featured Rosé", price: 16500, image: wineImg },
    { id: 4, name: "Featured Sparkling", price: 22000, image: wineImg },
    { id: 5, name: "Reserve Red Wine", price: 34000, image: wineImg },
    { id: 6, name: "Reserve White Wine", price: 31500, image: wineImg },
    { id: 7, name: "Sweet Red Wine", price: 15000, image: wineImg },
    { id: 8, name: "Brut Champagne", price: 45000, image: wineImg },
  ];
  return (
    <div>
      <TinyHeader />
      <Navbar />
      {/**<div className="border-y border-black/10">
        <div className="mx-auto max-w-7xl flex justify-between py-4">
          <Link className="font-cormorant font-bold" href="/">HOME</Link>
          <Link className="font-cormorant font-bold" href="/">ALL DRINKS</Link>
          <Link className="font-cormorant font-bold" href="/">WINE</Link>
          <Link className="font-cormorant font-bold" href="/">CHAMPAGNE</Link>
          <Link className="font-cormorant font-bold" href="/">COGNAC</Link>
          <Link className="font-cormorant font-bold" href="/">WHISKY</Link>
          <Link className="font-cormorant font-bold" href="/">VODKA</Link>
          <Link className="font-cormorant font-bold" href="/">RUM</Link>
          <Link className="font-cormorant font-bold" href="/">BRANDY</Link>
          <Link className="font-cormorant font-bold" href="/">OTHER SPIRITS</Link>
        </div>
      </div> */}
      <HeroCarouselWrapper />
      <div className="border-y border-black/10">
        <div className="py-3">
          <Marquee>
            <div className="flex gap-6 items-center font-dmsans text-[1rem] tracking-widest font-medium text-black/70">
              <p>RETAIL & WHOLESALE</p>
              <div className="h-0.5 w-0.5 bg-black rounded-full"></div>
              <p>SECURE CHECKOUT WITH PAYSTACK</p>
              <div className="h-0.5 w-0.5 bg-black rounded-full"></div>
              <p>PREMIUM WINES & SPIRITS</p>
              <div className="h-0.5 w-0.5 bg-black rounded-full"></div>
              <p>VISIT US IN LEKKI</p>
              <div className="h-0.5 w-0.5 bg-black rounded-full"></div>
              <p>18+ ONLY</p>
            </div>
          </Marquee>
        </div>
      </div>
      <div className="py-16 px-4">
        <div className="max-w-7xl mx-auto">
          <div className="flex items-end justify-between mb-10">
            <div>
              <p className="text-[1rem] uppercase tracking-widest font-medium font-dmsans text-red-950 mb-2">// Shop</p>
              <h2 className="text-[2.5rem] md:text-[4rem] font-serif font-medium leading-none text-black">
                Available <span className="italic">wines</span>
              </h2>
            </div>
            <a href="#" className="text-[0.85rem] font-mono tracking-wide font-medium hover:underline underline-offset-4 flex items-center gap-1 mb-1">
              View all
              <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={2.5} stroke="currentColor" className="h-3.5 w-3.5">
                <path strokeLinecap="round" strokeLinejoin="round" d="M13.5 4.5 21 12m0 0-7.5 7.5M21 12H3" />
              </svg>
            </a>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {products.map((product) => (
              <div key={product.id} className="grid gap-3">
                <div className="bg-[#f5f5f5] rounded-2xl h-[340px] md:h-[380px] flex items-center justify-center overflow-hidden">
                  <Image src={product.image} alt={product.name} className="object-contain h-[70%] w-auto"/>
                </div>
                <div>
                  <p className="text-[0.85rem] tracking-[0.2em] uppercase text-gray-500">Wine</p>
                  <p className="text-[2.1rem] text-black font-serif font-medium leading-tight">{product.name}</p>
                  <p className="text-[1rem] text-gray-700 font-medium">₦ {product.price}</p>
                </div>
                <div className="flex items-center gap-3 mt-1">
                  <div className="flex items-center border border-gray-200 rounded-full px-2 h-10">
                    <div className="cursor-pointer px-2 text-gray-500 select-none">−</div>
                    <p className="px-2 font-bold text-[0.9rem]">1</p>
                    <div className="cursor-pointer px-2 text-gray-500 select-none">+</div>
                  </div>
                  <div className="bg-black text-white h-12 flex-1 rounded-full flex items-center justify-center cursor-pointer hover:opacity-80 transition-opacity">
                    <p className="font-bold text-[0.9rem] tracking-wide font-dmsans">Add to bag</p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
      <WhyUs />
      <Testimonials />
      <CTA />
      <Footer />
    </div>
  );
}
