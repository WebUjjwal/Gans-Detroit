"use client";

import Image from "next/image";
import Button from "../../../components/Button/Button";
import ProductCard from "../../../components/Card/ProductCard";
import { Swiper, SwiperSlide } from "swiper/react";
import { Pagination } from "swiper/modules";
import Link from "next/link";

type Props = {};

const ProductDetailsUI = (props: Props) => {
  return (
    <div className="_container py-5 md:py-10">
      <div className="grid grid-cols-1 md:grid-cols-2 gap-5 mb-7 md:mb-24">
        <Image
          src={"/images/product-details.png"}
          alt=""
          width={0}
          height={0}
          sizes="100vw"
          className="w-full object-cover"
        />
        <div className="space-y-2 md:space-y-5">
          <h6 className="text-base md:h6">Product Category</h6>
          <h2 className="h2">Larry Legend 33</h2>
          <div className="space-y-1 md:space-y-[11px]">
            <h5 className="text-lg md:h5">Product Overview</h5>
            <p className="p">
              Larry Legend 33 is a premium hybrid strain meticulously crafted by
              Gans Detroit Cannabis. This strain is a favorite for its balanced
              effects, delivering a unique combination of uplifting energy and
              soothing relaxation.
            </p>
          </div>
          <div className="space-y-[11px]">
            <h5 className="h5">Where to Buy</h5>
            <p className="p">
              Use the 
              <Link href="/" className="text-[#FF8A4C] underline">
                Dispensary Locator 
              </Link>
              to find it near you.
            </p>
          </div>
        </div>
      </div>
      <div className="space-y-3 md:space-y-9">
        <div className="flex flex-col md:flex-row items-center justify-between gap-3">
          <h2 className="h2">Top Products</h2>
          <Button variant="outline">View all</Button>
        </div>

        {/* Desktop Device */}
        <div className="hidden md:grid md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-5">
          {ProductCardData.map(({ _id, proImg, proName, thc, cbd }) => (
            <ProductCard
              _id={_id}
              proImg={proImg}
              proName={proName}
              thc={thc}
              cbd={cbd}
            />
          ))}
        </div>

        {/* Mobile Device  */}
        <Swiper
          spaceBetween={30}
          slidesPerView={1}
          pagination={true}
          modules={[Pagination]}
          className="mySwiper md:hidden"
          style={{ paddingBottom: "30px" }}
        >
          {ProductCardData.map(({ _id, proImg, proName, thc, cbd }) => (
            <SwiperSlide key={_id}>
              <ProductCard
                _id={_id}
                proImg={proImg}
                proName={proName}
                thc={thc}
                cbd={cbd}
              />
            </SwiperSlide>
          ))}
        </Swiper>
      </div>
    </div>
  );
};

export default ProductDetailsUI;

const ProductCardData = [
  {
    _id: 378783,
    proImg: "pro-1.png",
    proName: "Water Melon Suger",
    thc: "THC - 75%",
    cbd: "CBD - 75%",
  },

  {
    _id: 378783,
    proImg: "pro-1.png",
    proName: "Water Melon Suger",
    thc: "THC - 75%",
  },

  {
    _id: 378783,
    proImg: "pro-2.png",
    proName: "Water Melon Suger",
    thc: "THC - 75%",
  },
  {
    _id: 378783,
    proImg: "pro-1.png",
    proName: "Water Melon Suger",
    thc: "THC - 75%",
    cbd: "CBD - 75%",
  },
  {
    _id: 378783,
    proImg: "pro-1.png",
    proName: "Water Melon Suger",
    thc: "THC - 75%",
    cbd: "CBD - 75%",
  },

  {
    _id: 378783,
    proImg: "pro-1.png",
    proName: "Water Melon Suger",
    thc: "THC - 75%",
  },

  {
    _id: 378783,
    proImg: "pro-2.png",
    proName: "Water Melon Suger",
    thc: "THC - 75%",
  },
  {
    _id: 378783,
    proImg: "pro-1.png",
    proName: "Water Melon Suger",
    thc: "THC - 75%",
    cbd: "CBD - 75%",
  },
];
