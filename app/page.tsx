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
      <div className="border-y border-black/10">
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
      </div>
      <HeroCarouselWrapper />
      <div className="border-y border-black/10">
        <div className="py-3">
          <Marquee>
            <div className="flex gap-6 items-center font-cormorant text-[1.1rem]">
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
      <div className="py-18">
        <div className="font-cormorant max-w-7xl mx-auto flex justify-between items-center">
          <p className="text-[3rem] font-semibold mb-4">Available wines</p>
          <div className="flex gap-2 items-center">
            <p className="text-[1.1rem]">View more</p>
            <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={2.0} stroke="currentColor" className="h-4 w-4">
              <path strokeLinecap="round" strokeLinejoin="round" d="M13.5 4.5 21 12m0 0-7.5 7.5M21 12H3" />
            </svg>
          </div>
        </div>
        <div className="max-w-7xl mx-auto grid grid-cols-4 gap-8">
          {products.map((product) => (
            <div className="font-cormorant">
              <div className="bg-gray-100 rounded-xl">
                <Image src={product.image} className="h-72 w-48 justify-self-center" alt="the products image" />
              </div>
              <div className="my-3">
                <p className="text-[1.6rem] font-bold">{product.name}</p>
                <p className="text-[1.5rem] font-bold -mt-2">₦ {product.price}</p>
              </div>
              <div className="flex gap-4">
                <div className="font-sans border w-fit px-6 py-1 rounded-lg text-2xl flex items-center gap-3">
                  <span>-</span>
                  <span className="font-cormorant">1</span>
                  <span>+</span>
                </div>
                <div className="bg-black rounded-lg flex w-full items-center justify-center cursor-pointer">
                  <p className="text-white font-bold text-[1.2rem]">Add to cart</p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
      <WhyUs />
      <Testimonials />
      <CTA />
      <Footer />
    </div>
  );
}
