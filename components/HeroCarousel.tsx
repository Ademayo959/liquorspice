"use client";

import { Swiper, SwiperSlide } from 'swiper/react';
import { Navigation, Pagination, A11y, Autoplay } from 'swiper/modules';
import 'swiper/css';
import 'swiper/css/navigation';
import 'swiper/css/pagination';
import 'swiper/css/scrollbar';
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
          spaceBetween={50}
          slidesPerView={1}
          navigation
          pagination={{ clickable: true }}
          scrollbar={{ draggable: true }}
          autoplay={{
            delay: 2200,
            disableOnInteraction: false,
            pauseOnMouseEnter: true,
          }}
          loop={true}
          className="rounded-2xl overflow-hidden [--swiper-navigation-color:black] [--swiper-navigation-size:20px]"
          onSlideChange={() => console.log('slide change')}
          onSwiper={(swiper) => console.log(swiper)}
        >
          <SwiperSlide>
            <Image src={banner1} className='w-full max-sm:h-[380px] max-sm:object-cover max-sm:object-[7%_center]' alt='banner1' />
          </SwiperSlide>
          <SwiperSlide>
            <Image src={banner2} className='w-full max-sm:h-[380px] max-sm:object-cover max-sm:object-[7%_center]' alt='banner2' />
          </SwiperSlide>
          <SwiperSlide>
            <Image src={banner3} className='w-full max-sm:h-[380px] max-sm:object-cover max-sm:object-[70%_center]' alt='banner3' />
          </SwiperSlide>
          <SwiperSlide>
            <Image src={banner4} className='w-full max-sm:h-[380px] max-sm:object-cover max-sm:object-[90%_center]' alt='banner4' />
          </SwiperSlide>
          <SwiperSlide>
            <Image src={banner5} className='w-full max-sm:h-[380px] max-sm:object-cover' alt='banner5' />
          </SwiperSlide>
        </Swiper>
      </div>
    </div>
  );
}