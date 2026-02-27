// components/FeaturesSlider.tsx
"use client";

import { Swiper, SwiperSlide } from "swiper/react";
import { Pagination } from "swiper/modules";
import PremiumCard from "../../../components/Card/PremiumCard";

const PremiumCardData = [
  {
    _id: 7676,
    icon: "premium-icon.svg",
    tittle: "Flowers",
    descrip: "Potent cannabis extracts such as wax, shatter, and live resin. ",
  },
  {
    _id: 75673,
    icon: "premium-icon.svg",
    tittle: "Pre-rolls",
    descrip: "Potent cannabis extracts such as wax, shatter, and live resin. ",
  },
  {
    _id: 6454,
    icon: "premium-icon.svg",
    tittle: "Concentrates",
    descrip: "Potent cannabis extracts such as wax, shatter, and live resin. ",
  },
  {
    _id: 8879,
    icon: "premium-icon.svg",
    tittle: "Edibles",
    descrip: "Potent cannabis extracts such as wax, shatter, and live resin. ",
  },
  {
    _id: 86445,
    icon: "premium-icon.svg",
    tittle: "Vape Cartridges",
    descrip: "Potent cannabis extracts such as wax, shatter, and live resin. ",
  },
  {
    _id: 98667,
    icon: "premium-icon.svg",
    tittle: "Infused Products",
    descrip: "Potent cannabis extracts such as wax, shatter, and live resin. ",
  },
];

const PremiumSlider: React.FC = () => {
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
      {PremiumCardData.map(({ _id, icon, tittle, descrip }: any) => (
        <SwiperSlide key={_id}>
          <PremiumCard
            key={_id}
            icon={icon}
            tittle={tittle}
            descrip={descrip}
          />
        </SwiperSlide>
      ))}
    </Swiper>
  );
};

export default PremiumSlider;
