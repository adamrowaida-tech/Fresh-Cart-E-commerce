import { Suspense } from "react";
import HeroSlider from "./_components/HeroSlider/HeroSlider";
import FeaturesStrip from "./_components/FeaturesStrip/FeaturesStrip";
import ShopByCategory from "./_components/ShopByCategory/ShopByCategory";
import PromoBanners from "./_components/PromoBanners/PromoBanners";
import FeaturedProducts from "./_components/FeaturedProducts/FeaturedProducts";
import NewsletterApp from "./_components/NewsletterApp/NewsletterApp";
import img1 from "../assets/images/home-slider-1.d79601a8.png";

export default function Home() {
  return (
    <>
      <HeroSlider images={[img1.src]} />
      <FeaturesStrip />

      <Suspense
        fallback={
          <div className="mx-auto my-12 h-64 w-[92%] animate-pulse rounded-xl bg-gray-100 sm:w-[90%]" />
        }
      >
        <ShopByCategory />
      </Suspense>

      <PromoBanners />

      <Suspense
        fallback={
          <div className="mx-auto my-8 h-96 w-[92%] animate-pulse rounded-xl bg-gray-100 sm:w-[90%]" />
        }
      >
        <FeaturedProducts />
      </Suspense>

      <NewsletterApp />
    </>
  );
}
