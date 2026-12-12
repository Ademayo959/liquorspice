import Image from "next/image";
import Marquee from "react-fast-marquee";
import TinyHeader from "@/components/TinyHeader";
import HeroCarouselWrapper from "@/components/HeroCarouselWrapper";
import Link from "next/link";
import Navbar from "@/components/Navbar";

export default function Home() {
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
    </div>
  );
}
