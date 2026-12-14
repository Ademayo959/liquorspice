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
            <Image src={banner1} className="w-full h-[60vh]" alt="banner1" />
          </SwiperSlide>
          <SwiperSlide>
            <Image src={banner2} className="w-full h-[60vh]" alt="banner2" />
          </SwiperSlide>
          <SwiperSlide>
            <Image src={banner3} className="w-full h-[60vh]" alt="banner3" />
          </SwiperSlide>
          <SwiperSlide>
            <Image src={banner4} className="w-full h-[60vh]" alt="banner4" />
          </SwiperSlide>
          <SwiperSlide>
            <Image src={banner5} className="w-full h-[60vh]" alt="banner5" />
          </SwiperSlide>
        </Swiper>
      </div>
    </div>
  );
}