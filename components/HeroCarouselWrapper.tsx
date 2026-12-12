"use client";

import dynamic from "next/dynamic";

const HeroCarousel = dynamic(
  () => import("./HeroCarousel"),
  {
    ssr: false,
    loading: () => <div className="w-full aspect-[3/1]" />,
  }
);

export default function HeroCarouselWrapper() {
  return <HeroCarousel />;
}