"use client"

import Marquee from "react-fast-marquee"

const reviews = [
  { name: "[Customer name]", text: "Add a real customer review here. Two or three sentences work best." },
  { name: "[Customer name]", text: "Add a real customer review here." },
  { name: "[Customer name]", text: "Add a real customer review here. Two or three sentences work best." },
  { name: "[Customer name]", text: "Add a real customer review here." },
  { name: "[Customer name]", text: "Add a real customer review here. Two or three sentences work best." },
  { name: "[Customer name]", text: "Add a real customer review here." },
]

function ReviewCard({ name, text }: { name: string; text: string }) {
  return (
    <div className="font-dmsans w-[320px] md:w-[360px] shrink-0 border border-gray-200 rounded-2xl py-8 px-10 bg-white mx-2">
      <div className="flex items-center gap-3 mb-4">
        <div className="h-11 w-11 rounded-full bg-gray-100 flex items-center justify-center">
          <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className="h-5 w-5 text-gray-400">
            <path strokeLinecap="round" strokeLinejoin="round" d="M15.75 6a3.75 3.75 0 1 1-7.5 0 3.75 3.75 0 0 1 7.5 0ZM4.501 20.118a7.5 7.5 0 0 1 14.998 0A17.933 17.933 0 0 1 12 21.75c-2.676 0-5.216-.584-7.499-1.632Z" />
          </svg>
        </div>
        <p className="font-bold text-[1.1rem] text-gray-700">{name}</p>
      </div>
      <p className="text-gray-500 text-[1.1rem] leading-relaxed line-clamp-2">{text}</p>
    </div>
  )
}

export default function Testimonials() {
  return (
    <section className="font-serif py-20 overflow-hidden">
      {/* Header */}
      <div className="max-w-7xl mx-auto px-4 text-center mb-12">
        <p className="text-[1rem] uppercase tracking-widest font-medium font-dmsans text-red-900 mb-2">// REVIEWS</p>
        <h2 className="text-[2.5rem] md:text-[4.3rem] leading-none text-black">
          What our customers <span className="italic">say</span>
        </h2>
        <p className="text-gray-500 text-[0.9rem] font-dmsans mt-3">5.0 · 22 Google reviews</p>
      </div>

      {/* Marquee rows — top slides left, bottom slides right */}
      <div className="grid gap-4">
        <Marquee speed={40} gradient={false} pauseOnHover>
          {reviews.map((r, i) => (
            <ReviewCard key={`top-${i}`} name={r.name} text={r.text} />
          ))}
        </Marquee>

        <Marquee speed={40} gradient={false} pauseOnHover direction="right">
          {reviews.map((r, i) => (
            <ReviewCard key={`bottom-${i}`} name={r.name} text={r.text} />
          ))}
        </Marquee>
      </div>
    </section>
  )
}