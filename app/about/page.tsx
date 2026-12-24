"use client"

import { useEffect, useRef } from "react"
import Marquee from "react-fast-marquee"
import Image from "next/image"
import Link from "next/link"
import Navbar from "@/components/Navbar"
import Footer from "@/components/Footer"
import TinyHeader from "@/components/TinyHeader"
import casamigos from "@/assets/casamigos.png"
import winePic from "@/assets/winePic.png"
import slider1 from "@/assets/aboutslider/slider1.jpg"
import slider2 from "@/assets/aboutslider/slider2.jpg"
import slider3 from "@/assets/aboutslider/slider3.jpg"
import slider4 from "@/assets/aboutslider/slider4.jpg"
import slider5 from "@/assets/aboutslider/slider5.jpg"
import slider6 from "@/assets/aboutslider/slider6.jpg"
import slider7 from "@/assets/aboutslider/slider7.jpg"

const images = [slider1, slider2, slider3, slider4, slider5, slider6, slider7]
const instaImages = [slider1, slider2, slider3, slider4, slider5]


export default function page() {
  const wrapRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    let rafId: number

    const tick = () => {
      if (!wrapRef.current) return
      const cards = wrapRef.current.querySelectorAll<HTMLDivElement>(".slider-card")
      const vw = window.innerWidth
      const center = vw / 2

      cards.forEach((card) => {
        const rect = card.getBoundingClientRect()
        const cardCenter = rect.left + rect.width / 2
        const dist = Math.abs(cardCenter - center) / center
        const clamped = Math.min(dist, 1)
        const scale = 0.72 + clamped * 0.38
        card.style.transform = `scale(${scale})`
      })

      rafId = requestAnimationFrame(tick)
    }

    rafId = requestAnimationFrame(tick)
    return () => cancelAnimationFrame(rafId)
  }, [])

  return (
    <div>
      <TinyHeader />
      <Navbar />
      <div className="max-w-7xl mx-auto">
        <div className="font-serif">
          <div className="max-w-7xl mx-auto px-4">
            <div className="mt-10 max-sm:mt-15 text-center">
              <p className="text-[0.85rem] uppercase tracking-widest font-semibold font-dmsans text-red-900 mb-2">
            // ABOUT US
              </p>
              <h2 className="text-[5.5rem] max-sm:text-[3.2rem] my-1 font-serif leading-[1.05] text-black font-[500]">
                Good drinks,<br />
                shared in <span className="italic">Lekki.</span>
              </h2>
              <p className="text-gray-600 font-dmsans font-medium text-[1rem] max-sm:text-[0.9rem] max-w-xl mx-auto mt-4">
                Liquor Spice is a drinks shop in Lekki, Lagos. Premium wines, champagnes and spirits, for one bottle or a whole event.
              </p>

              <div className="flex justify-center gap-3 mt-8 max-sm:flex-col max-sm:items-center">
                <Link href="/shop" className="bg-black text-white rounded-full py-3 px-8 max-sm:w-full cursor-pointer hover:opacity-80 transition-opacity">
                  <p className="font-bold font-dmsans text-[0.95rem] tracking-wide text-center">Shop the collection</p>
                </Link>
                <Link href="/locateus" className="border border-gray-300 text-black rounded-full py-3 px-8 max-sm:w-full cursor-pointer hover:bg-gray-50 transition-colors">
                  <p className="font-bold font-dmsans text-[0.95rem] tracking-wide text-center">Visit the shop</p>
                </Link>
              </div>
            </div>
          </div>
        </div>
        <div className="font-serif overflow-hidden py-10 max-sm:py-6" ref={wrapRef}>
          <Marquee speed={40} gradient={false} pauseOnHover>
            <div className="flex gap-3 items-center mr-5">
              {images.map((img, i) => (
                <div
                  key={i}
                  className="slider-card relative h-[320px] w-[260px] max-sm:h-[200px] max-sm:w-[170px] rounded-3xl overflow-hidden shrink-0 transition-transform duration-75 will-change-transform"
                >
                  <Image src={img} alt={`slider${i + 1}`} fill className="object-cover" />
                </div>
              ))}
            </div>
          </Marquee>
        </div>
        <div className="font-serif px-4 py-16 max-sm:py-10">
          <div className="max-w-7xl mx-auto grid grid-cols-3 max-sm:grid-cols-1 gap-8 max-sm:gap-6">
            <div className="text-center px-6 max-sm:px-0">
              <p className="font-dmsans font-semibold text-[1rem] text-black">Curated selection</p>
              <p className="font-dmsans text-[0.9rem] text-gray-600 mt-1">Wines, champagnes and spirits for every occasion.</p>
            </div>
            <div className="text-center px-6 max-sm:px-0 border-l border-r border-gray-200 max-sm:border-l-0 max-sm:border-r-0 max-sm:border-t max-sm:border-b max-sm:py-6">
              <p className="font-dmsans font-semibold text-[1rem] text-black">Retail and wholesale</p>
              <p className="font-dmsans text-[0.9rem] text-gray-600 mt-1">One bottle for dinner, or a full order for your event.</p>
            </div>
            <div className="text-center px-6 max-sm:px-0">
              <p className="font-dmsans font-semibold text-[1rem] text-black">Visit us in Lekki</p>
              <p className="font-dmsans text-[0.9rem] text-gray-600 mt-1">E-mart Mall, Orchid Road, before Royal Pine Estate gate.</p>
            </div>
          </div>
        </div>
        <div className="font-serif px-4 py-16 max-sm:py-10">
          <div className="max-w-7xl mx-auto grid grid-cols-[20%_80%] max-sm:grid-cols-1 gap-8">
            <div>
              <p className="text-[0.85rem] uppercase tracking-widest font-semibold font-dmsans text-red-900">// OUR STORY</p>
            </div>
            <div>
              <p className="font-serif text-[2.4rem] max-sm:text-[1.8rem] leading-[1.15] text-black font-[500]">
                We retail and wholesale premium wines, champagnes, spirits, vodka, cognacs and brandy, and lots more, from our shop in Lekki.
              </p>
              <p className="text-gray-500 font-dmsans text-[0.95rem] mt-6 max-w-2xl">
                [Placeholder.]
              </p>
              <div className="border-t border-gray-200 mt-10 pt-6 grid grid-cols-3 max-sm:grid-cols-1 gap-6">
                <div>
                  <p className="text-[0.75rem] uppercase tracking-widest text-gray-500 font-dmsans">Established</p>
                  <p className="font-dmsans font-semibold text-[0.95rem] text-black mt-1">2022</p>
                </div>
                <div>
                  <p className="text-[0.75rem] uppercase tracking-widest text-gray-500 font-dmsans">Serving</p>
                  <p className="font-dmsans font-semibold text-[0.95rem] text-black mt-1">Retail &amp; wholesale</p>
                </div>
                <div>
                  <p className="text-[0.75rem] uppercase tracking-widest text-gray-500 font-dmsans">Find us</p>
                  <p className="font-dmsans font-semibold text-[0.95rem] text-black mt-1">E-mart Mall, Lekki</p>
                </div>
              </div>
            </div>
          </div>
        </div>



      </div>
      <div className="bg-[#5b1626] font-serif py-20 max-sm:py-14 px-4">
        <div className="max-w-7xl mx-auto text-center">

          <p className="text-[0.85rem] uppercase tracking-widest font-semibold font-dmsans text-white/70 mb-3">
          // INSTAGRAM
          </p>

          <h2 className="text-[3.4rem] max-sm:text-[2.4rem] font-serif leading-[1.05] text-white font-[500]">
            Follow the <span className="italic">vibe</span>
          </h2>

          <p className="text-white/70 font-dmsans text-[1rem] max-w-md mx-auto mt-4">
            New arrivals, shop moments and good times, shared on our Instagram.
          </p>
          <div className="bg-white text-black rounded-full py-3 px-7 w-fit mx-auto mt-7 cursor-pointer hover:opacity-90 transition-opacity">
            <p className="font-bold font-dmsans text-[0.9rem] tracking-wide flex items-center gap-2">
              <svg xmlns="http://www.w3.org/2000/svg" width={24} height={24}
                fill={"currentColor"} viewBox={"0 0 24 24"}>
                {/* Boxicons v4.0.0 https://boxicons.com | License  https://docs.boxicons.com/free */}
                <path d="M11.999 7.377a4.623 4.623 0 1 0 0 9.248 4.623 4.623 0 0 0 0-9.248m0 7.627a3.004 3.004 0 1 1 0-6.008 3.004 3.004 0 0 1 0 6.008m4.807-8.875a1.078 1.078 0 1 0 0 2.156 1.078 1.078 0 1 0 0-2.156" /><path d="M20.533 6.111A4.6 4.6 0 0 0 17.9 3.479a6.6 6.6 0 0 0-2.186-.42c-.963-.042-1.268-.054-3.71-.054s-2.755 0-3.71.054a6.6 6.6 0 0 0-2.184.42 4.6 4.6 0 0 0-2.633 2.632 6.6 6.6 0 0 0-.419 2.186c-.043.962-.056 1.267-.056 3.71s0 2.753.056 3.71c.015.748.156 1.486.419 2.187a4.6 4.6 0 0 0 2.634 2.632 6.6 6.6 0 0 0 2.185.45c.963.042 1.268.055 3.71.055s2.755 0 3.71-.055a6.6 6.6 0 0 0 2.186-.419 4.6 4.6 0 0 0 2.633-2.633c.263-.7.404-1.438.419-2.186.043-.962.056-1.267.056-3.71s0-2.753-.056-3.71a6.6 6.6 0 0 0-.421-2.217m-1.218 9.532a5 5 0 0 1-.311 1.688 3 3 0 0 1-1.712 1.711 5 5 0 0 1-1.67.311c-.95.044-1.218.055-3.654.055-2.438 0-2.687 0-3.655-.055a5 5 0 0 1-1.669-.311 3 3 0 0 1-1.719-1.711 5.1 5.1 0 0 1-.311-1.669c-.043-.95-.053-1.218-.053-3.654s0-2.686.053-3.655a5 5 0 0 1 .311-1.687c.305-.789.93-1.41 1.719-1.712a5 5 0 0 1 1.669-.311c.951-.043 1.218-.055 3.655-.055s2.687 0 3.654.055a5 5 0 0 1 1.67.311 3 3 0 0 1 1.712 1.712 5.1 5.1 0 0 1 .311 1.669c.043.951.054 1.218.054 3.655s0 2.698-.043 3.654z" />
              </svg>
              Follow @ddliquorspice
            </p>
          </div>
        </div>
        {/* Image strip */}
        <div className="max-w-7xl mx-auto grid grid-cols-5 max-sm:grid-cols-2 gap-5 mt-14">
          {instaImages.map((img, i) => (
            <div
              key={i}
              className="relative bg-white p-2 rounded-2xl aspect-square overflow-hidden transition-all duration-300 ease-out rotate-3 hover:rotate-0 hover:-translate-y-2 hover:scale-[1.04] hover:shadow-xl group"
              style={{ transitionDelay: `${i * 20}ms` }}
            >
              <div className="relative w-full h-full rounded-xl overflow-hidden transition-transform duration-500 ease-out group-hover:scale-110">
                <Image
                  src={img}
                  alt={`instagram ${i + 1}`}
                  fill
                  className="object-cover transition-transform duration-500 ease-out group-hover:rotate-2"
                />
              </div>
            </div>
          ))}
        </div>
      </div>
      <div className="font-serif px-4 my-16 max-sm:my-10">
        <div className="max-w-7xl mx-auto bg-gradient-to-br from-[#0d0d0d] via-[#2a0a12] to-[#4a0f1e] rounded-3xl overflow-hidden">
          <div className="grid grid-cols-[55%_45%] max-sm:grid-cols-1 items-center">
            <div className="py-16 px-12 max-sm:py-10 max-sm:px-6">
              <p className="text-[0.85rem] uppercase tracking-widest font-semibold font-dmsans text-white/60 mb-3">VISIT THE SHOP</p>
              <h2 className="text-[3.4rem] max-sm:text-[2.4rem] font-serif leading-[1.05] text-white font-[500]">
                Come and see us in <span className="italic">Lekki.</span>
              </h2>
              <p className="text-white/70 font-dmsans text-[1rem] max-w-sm mt-5">Shop 11, E-mart Mall, Orchid Road, before Royal Pine Estate gate.</p>
              <div className="flex gap-3 mt-8 max-sm:flex-col">
                <Link href="/locateus" className="bg-white text-black rounded-full py-3 px-7 cursor-pointer hover:opacity-90 transition-opacity">
                  <p className="font-bold font-dmsans text-[0.85rem] tracking-wide text-center">Find the shop</p>
                </Link>
                <Link href="/contact" className="border border-white/40 text-white rounded-full py-3 px-7 cursor-pointer hover:bg-white/10 transition-colors">
                  <p className="font-bold font-dmsans text-[0.85rem] tracking-wide text-center">Contact us</p>
                </Link>
              </div>
            </div>
            <div className="relative h-full min-h-[380px] max-sm:min-h-[260px]">
              <div className="absolute right-8 bottom-0 max-sm:right-1/2 max-sm:translate-x-1/2 flex items-end">
                <Image src={casamigos} alt="Casamigos" className="h-[340px] max-sm:h-[220px] w-auto object-contain" />
                <Image src={winePic} alt="Don Julio" className="h-[300px] max-sm:h-[190px] w-auto object-contain -ml-10 max-sm:-ml-6" />
              </div>
            </div>
          </div>
        </div>
      </div>
      <Footer />
    </div>
  )
};
