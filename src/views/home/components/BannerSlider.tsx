"use client";

import { Swiper, SwiperSlide } from "swiper/react";
import { Navigation, Autoplay } from "swiper/modules";
import { motion } from "framer-motion"; // Import Framer Motion
import React from "react";
import { FaChevronLeft, FaChevronRight } from "react-icons/fa";
import { FaLocationDot } from "react-icons/fa6";
import Button from "../../../components/Button/Button";

interface SlideData {
  id: number;
  title: string;
  description: string;
  bgImage: string;
  contentImage: string;
}

const slides: SlideData[] = [
  {
    id: 1,
    title: "Detroit's Finest Cannabis Where Quality Meets Passion",
    description:
      "At GANS Detroit, we deliver premium cannabis crafted with care and rooted in Detroit's spirit. Explore our collection and experience the difference.",
    bgImage: "/images/slide-2.png",
    contentImage: "jh",
  },
  {
    id: 2,
    title: "Another Premium Cannabis Collection",
    description:
      "Discover our unique blends and experience the finest quality in every product. Quality and passion define us.",
    bgImage: "/images/slide-1.png",
    contentImage: "/path-to-content-image2.png",
  },
  {
    id: 3,
    title: "Detroit's Finest Cannabis Where Quality Meets Passion",
    description:
      "At GANS Detroit, we deliver premium cannabis crafted with care and rooted in Detroit's spirit. Explore our collection and experience the difference.",
    bgImage: "/images/slide-2.png",
    contentImage: "jh",
  },
  {
    id: 4,
    title: "Experience Detroit's Premium Cannabis",
    description:
      "At GANS Detroit, we deliver premium cannabis crafted with care and rooted in Detroit’s spirit. Explore our collection and experience the difference.",
    bgImage: "/images/slide-1.png",
    contentImage: "/path-to-content-image2.png",
  },
];

const BannerSlider = () => {
  const contentVariants = {
    hidden: { opacity: 0, y: 50 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.8 } },
  };

  return (
    <div className="relative w-full lg:h-screen h-[70vh]">
      <div className="custom-swiper-navigation">
        {/* <button
          className="swiper-button-prev !text-sm bg-gray-800 text-white p-2 rounded-full absolute top-1/2 left-4 z-10 transform -translate-y-1/2"
          id="custom-prev"
        >
          <FaChevronLeft className="!w-5 !h-5" />
        </button> */}
        <button
          type="button"
          className="absolute top-0 start-0 z-30 flex items-center justify-center h-full px-4 cursor-pointer group focus:outline-none"
          id="custom-prev"
        >
          <span className="inline-flex items-center justify-center w-10 h-10 rounded-full bg-white/30 dark:bg-gray-800/30 group-hover:bg-white/50 dark:group-hover:bg-gray-800/60 group-focus:ring-4 group-focus:ring-white dark:group-focus:ring-gray-800/70 group-focus:outline-none">
            <svg
              className="w-4 h-4 text-white dark:text-gray-800 rtl:rotate-180"
              aria-hidden="true"
              xmlns="http://www.w3.org/2000/svg"
              fill="none"
              viewBox="0 0 6 10"
            >
              <path
                stroke="currentColor"
                stroke-linecap="round"
                stroke-linejoin="round"
                stroke-width="2"
                d="M5 1 1 5l4 4"
              />
            </svg>
            <span className="sr-only">Previous</span>
          </span>
        </button>
        {/* <button
          className="swiper-button-next bg-gray-800 text-white p-2 rounded-full absolute top-1/2 right-4 z-10 transform -translate-y-1/2"
          id="custom-next"
        >
          <FaChevronRight className="!w-5 !h-5" />
        </button> */}
        <button
          type="button"
          className="absolute top-0 end-0 z-30 flex items-center justify-center h-full px-4 cursor-pointer group focus:outline-none"
          id="custom-next"
        >
          <span className="inline-flex items-center justify-center w-10 h-10 rounded-full bg-white/30 dark:bg-gray-800/30 group-hover:bg-white/50 dark:group-hover:bg-gray-800/60 group-focus:ring-4 group-focus:ring-white dark:group-focus:ring-gray-800/70 group-focus:outline-none">
            <svg
              className="w-4 h-4 text-white dark:text-gray-800 rtl:rotate-180"
              aria-hidden="true"
              xmlns="http://www.w3.org/2000/svg"
              fill="none"
              viewBox="0 0 6 10"
            >
              <path
                stroke="currentColor"
                stroke-linecap="round"
                stroke-linejoin="round"
                stroke-width="2"
                d="m1 9 4-4-4-4"
              />
            </svg>
            <span className="sr-only">Next</span>
          </span>
        </button>
      </div>

      <Swiper
        modules={[Navigation, Autoplay]}
        autoplay={{ delay: 3000 }}
        navigation={{
          nextEl: "#custom-next",
          prevEl: "#custom-prev",
        }}
        loop={true}
        className="w-full h-full"
      >
        {slides.map((slide) => (
          <SwiperSlide key={slide.id}>
            <div
              className="bannerSlider relative w-full h-full bg-cover bg-center"
              style={{ backgroundImage: `url(${slide.bgImage})` }}
            >
              <div className="absolute inset-0 bg-gradient-to-r from-black to-transparent text-white lg:px-20 px-0 flex lg:items-center items-start max-lg:pt-20 lg:justify-start justify-center">
                <motion.div
                  className="_container"
                  initial="hidden"
                  whileInView="visible"
                  viewport={{ once: true }}
                  variants={contentVariants}
                >
                  <div className="lg:max-w-[920px] max-w-full max-lg:text-center">
                    <h1 className="text-3xl lg:text-6xl font-bold mb-4">
                      {slide.title}
                    </h1>
                    <p className="text-base font-light mb-8">
                      {slide.description}
                    </p>
                    <div className="mt-6 flex gap-4 !inter max-lg:flex-col">
                      <Button
                        variant="secondary"
                        children="Learn more"
                      ></Button>
                      <Button variant="secondary">
                        <FaLocationDot className="" />
                        Find us
                      </Button>
                    </div>
                  </div>
                </motion.div>
              </div>
            </div>
          </SwiperSlide>
        ))}
      </Swiper>
    </div>
  );
};

export default BannerSlider;
