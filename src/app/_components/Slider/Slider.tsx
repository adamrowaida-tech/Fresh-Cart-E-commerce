"use client";

import React from "react";
import { Swiper, SwiperSlide } from "swiper/react";
import "swiper/css";
import { Navigation, Pagination } from "swiper/modules";
import "swiper/css/navigation";
import "swiper/css/pagination";

export default function Slider({
  spaceBetween = 0,
  slidePreview = 1,
  listOfImages,
  heightClass,
}: {
  spaceBetween?: number;
  slidePreview?: number;
  listOfImages: string[];
  heightClass: string;
}) {
  return (
    <>
      <Swiper
        modules={[Navigation, Pagination]}
        className={`${heightClass} my-10 p-4`}
        spaceBetween={spaceBetween}
        slidesPerView={slidePreview}
        pagination={{
          clickable: true,
          renderBullet(index, className) {
            return `<span class="${className} w-4! h-4! bg-black!"></span>`;
          },
          bulletActiveClass: "w-8! rounded-full! h-4! bg-black!",
        }}
        navigation
      >
        {listOfImages.map((src) => (
          <SwiperSlide key={src}>
            <img src={src} alt={src} className="w-full" />{" "}
          </SwiperSlide>
        ))}
      </Swiper>
    </>
  );
}
