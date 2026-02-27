// components/FeaturesSlider.tsx
"use client";

import { Swiper, SwiperSlide } from "swiper/react";
import { Pagination } from "swiper/modules";
import FeaturesCard from "../../../components/Card/FeaturesCard";

const FeaturedCardData = [
  {
    _id: 65665,
    proImg: "pro-1.png",
    proName: "Gans - Detroit Runtz Disposable",
    proDescrip:
      "It is a long established fact that a reader will be distracted by the readable.",
  },

  {
    _id: 6656,
    proImg: "pro-1.png",
    proName: "Gans - Detroit Runtz Disposable",
    proDescrip:
      "It is a long established fact that a reader will be distracted by the readable.",
  },

  {
    _id: 23424,
    proImg: "pro-2.png",
    proName: "Gans - Detroit Runtz Disposable",
    proDescrip:
      "It is a long established fact that a reader will be distracted by the readable.",
  },

  {
    _id: 7857,
    proImg: "pro-1.png",
    proName: "Gans - Detroit Runtz Disposable",
    proDescrip:
      "It is a long established fact that a reader will be distracted by the readable.",
  },
  {
    _id: 65342,
    proImg: "pro-2.png",
    proName: "Gans - Detroit Runtz Disposable",
    proDescrip:
      "It is a long established fact that a reader will be distracted by the readable.",
  },
  {
    _id: 23424,
    proImg: "pro-1.png",
    proName: "Gans - Detroit Runtz Disposable",
    proDescrip:
      "It is a long established fact that a reader will be distracted by the readable.",
  },
];

const FeaturesSlider: React.FC = () => {
  return (
    <Swiper
      modules={[Pagination]}
      spaceBetween={20}
      slidesPerView={1}
      pagination={true}
      breakpoints={{
        640: { slidesPerView: 1 },
        768: { slidesPerView: 2 },
        1024: { slidesPerView: 3 },
        1280: { slidesPerView: 4 },
      }}
      className="w-full !pb-9"
    >
      {FeaturedCardData.map(({ _id, proImg, proName, proDescrip }: any) => (
        <SwiperSlide key={_id}>
          <FeaturesCard
            proImg={proImg}
            proName={proName}
            proDescrip={proDescrip}
          />
        </SwiperSlide>
      ))}
    </Swiper>
  );
};

export default FeaturesSlider;
