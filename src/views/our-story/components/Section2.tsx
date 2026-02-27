"use client";
import React from "react";
import IconCard from "../../../components/Card/IconCard";
import { Swiper, SwiperSlide } from "swiper/react";
import { Pagination, Navigation } from "swiper/modules";

type Props = {};

const Section2 = (props: Props) => {
    return <div className="py-4 md:py-8  bg-[url('/images/About.png')] bg-cover bg-center">
        <div className="_container">
            <div className="md:space-y-4 space-y-2">
                <h2 className=" h2 text-center text-white xl:w-[40%] xl:mx-auto">Our Premium Cannabis Selection</h2>
                <p className="p text-center text-white xl:w-1/2 xl:mx-auto">We deliver premium cannabis crafted with care and rooted in Detroit’s spirit. Explore our collection and experience the difference.</p>
                <div className=" hidden xl:grid xl:grid-cols-4 gap-4">
                    {[1, 2, 3, 4].map((x) =>
                        <IconCard key={x} />
                    )}

                </div>
                <div className="xl:hidden relative" id="hi">
                    <Swiper
                        modules={[Pagination]}
                        spaceBetween={20}
                        slidesPerView={1}
                        pagination={{ clickable: true }}
                        breakpoints={{
                            640: { slidesPerView: 1 },
                            768: { slidesPerView: 2 },
                            1024: { slidesPerView: 3 },
                            1280: { slidesPerView: 4 },
                        }}
                        className="w-full !pb-9"
                    >
                        {[1, 2, 3, 4].map((x) => (
                            <SwiperSlide key={x}>
                                <IconCard />
                            </SwiperSlide>
                        ))}
                    </Swiper>
                </div>

            </div>
        </div>

    </div>;
};

export default Section2;
