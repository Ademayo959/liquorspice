"use client";

import { Swiper, SwiperSlide } from 'swiper/react';
import { Navigation, Pagination, A11y, Autoplay } from 'swiper/modules';
import 'swiper/css';
import 'swiper/css/navigation';
import 'swiper/css/pagination';
import 'swiper/css/a11y';

import banner1 from "@/assets/carousel/banner1.png";
import banner2 from "@/assets/carousel/banner2.png";
import banner3 from "@/assets/carousel/banner3.jpeg";
import banner4 from "@/assets/carousel/banner4.png";
import banner5 from "@/assets/carousel/banner5.png";
import Image from 'next/image';

export default function HeroCarousel() {
  return (
    <div className="font-cormorant px-4 py-4">
      <div className="max-w-7xl mx-auto">
        <Swiper
          modules={[Navigation, Pagination, A11y, Autoplay]}
          slidesPerView={1}
          navigation
          pagination={{ clickable: true }}
          autoplay={{
            delay: 4000,
            disableOnInteraction: false,
            pauseOnMouseEnter: true,
          }}
          loop={true}
          className="rounded-2xl overflow-hidden [--swiper-navigation-color:black] [--swiper-navigation-size:20px]"
        >
          <SwiperSlide>
            <div className="relative w-full aspect-[4/5] sm:aspect-[16/9]">
              <Image src={banner1} fill className="object-cover object-[7%_center]" alt="banner1" />
            </div>
          </SwiperSlide>
          <SwiperSlide>
            <div className="relative w-full aspect-[4/5] sm:aspect-[16/9]">
              <Image src={banner2} fill className="object-cover object-[7%_center]" alt="banner2" />
            </div>
          </SwiperSlide>
          <SwiperSlide>
            <div className="relative w-full aspect-[4/5] sm:aspect-[16/9]">
              <Image src={banner3} fill className="object-cover object-[70%_right]" alt="banner3" />
            </div>
          </SwiperSlide>
          <SwiperSlide>
            <div className="relative w-full aspect-[4/5] sm:aspect-[16/9]">
              <Image src={banner4} fill className="object-cover object-[90%_right]" alt="banner4" />
            </div>
          </SwiperSlide>
          <SwiperSlide>
            <div className="relative w-full aspect-[4/5] sm:aspect-[16/9]">
              <Image src={banner5} fill className="object-cover" alt="banner5" />
            </div>
          </SwiperSlide>
        </Swiper>
      </div>
    </div>
  );
}