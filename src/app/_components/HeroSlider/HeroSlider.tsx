"use client";

import Link from "next/link";
import { Swiper, SwiperSlide } from "swiper/react";
import { Autoplay, Navigation, Pagination } from "swiper/modules";
import { ChevronLeft, ChevronRight } from "lucide-react";
import "swiper/css";
import "swiper/css/navigation";
import "swiper/css/pagination";

type Slide = {
  title: string;
  subtitle: string;
  primary: { label: string; href: string };
  secondary: { label: string; href: string };
};

const slides: Slide[] = [
  {
    title: "Fresh Products Delivered to your Door",
    subtitle: "Get 20% off your first order",
    primary: { label: "Shop Now", href: "/shop" },
    secondary: { label: "View Deals", href: "/shop?sort=price-asc" },
  },
  {
    title: "Premium Quality Guaranteed",
    subtitle: "Fresh from farm to your table",
    primary: { label: "Shop Now", href: "/shop" },
    secondary: { label: "Learn More", href: "/categories" },
  },
  {
    title: "Fast & Free Delivery",
    subtitle: "Same day delivery available",
    primary: { label: "Order Now", href: "/shop" },
    secondary: { label: "Browse Brands", href: "/brands" },
  },
];

export default function HeroSlider({ images }: { images: string[] }) {
  return (
    <section className="relative">
      <Swiper
        modules={[Navigation, Pagination, Autoplay]}
        loop
        autoplay={{ delay: 5000, disableOnInteraction: false }}
        slidesPerView={1}
        navigation={{ prevEl: ".hero-prev", nextEl: ".hero-next" }}
        pagination={{
          clickable: true,
          renderBullet(_index, className) {
            return `<span class="${className} size-2.5! bg-white/60! opacity-100! transition-all"></span>`;
          },
          bulletActiveClass: "w-9! rounded-full! bg-white!",
        }}
        className="h-100 sm:h-105 lg:h-125"
      >
        {slides.map((slide, i) => (
          <SwiperSlide key={slide.title}>
            <div className="relative size-full">
              
              <img
                src={images[i % images.length]}
                alt={slide.title}
                className="absolute inset-0 size-full object-cover"
              />

              <div className="absolute inset-0 bg-linear-to-r from-green-700/95 via-green-600/85 to-green-500/70" />

              <div className="relative mx-auto flex h-full max-w-7xl items-center px-6 sm:px-14 lg:px-20">
                <div className="max-w-xl text-white">
                  <h2 className="text-3xl font-bold leading-tight sm:text-4xl lg:text-5xl">
                    {slide.title}
                  </h2>
                  <p className="mt-3 text-base sm:text-lg">{slide.subtitle}</p>

                  <div className="mt-6 flex flex-wrap gap-3">
                    <Link
                      href={slide.primary.href}
                      className="rounded-lg bg-white px-6 py-3 text-sm font-semibold text-green-600 transition hover:bg-green-50 sm:px-8 sm:text-base"
                    >
                      {slide.primary.label}
                    </Link>
                    <Link
                      href={slide.secondary.href}
                      className="rounded-lg border-2 border-white/80 px-6 py-3 text-sm font-semibold text-white transition hover:bg-white/10 sm:px-8 sm:text-base"
                    >
                      {slide.secondary.label}
                    </Link>
                  </div>
                </div>
              </div>
            </div>
          </SwiperSlide>
        ))}
      </Swiper>

      <button
        aria-label="Previous slide"
        className="hero-prev absolute left-3 cursor-pointer top-1/2 z-20 hidden size-11 -translate-y-1/2 items-center justify-center rounded-full bg-white text-green-600 shadow-lg transition hover:bg-green-50 sm:flex lg:left-5"
      >
        <ChevronLeft size={22} />
      </button>
      <button
        aria-label="Next slide"
        className="hero-next absolute right-3 cursor-pointer top-1/2 z-20 hidden size-11 -translate-y-1/2 items-center justify-center rounded-full bg-white text-green-600 shadow-lg transition hover:bg-green-50 sm:flex lg:right-5"
      >
        <ChevronRight size={22} />
      </button>
    </section>
  );
}

