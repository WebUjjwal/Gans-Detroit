import Image from "next/image";
import Link from "next/link";
import React from "react";

type Props = {};

const Section1 = (props: Props) => {
    return <div className="xl:pt-[63px] xl:pb-[26px] pt-[17px] pb-[15px] bg-[url('/images/noise.png')] bg-cover bg-center">
        <div className="_container">
            <h1 className="h1 text-center xl:mb-3.5 mb-2">Rooted in Detroit. Crafted with Passion</h1>
            <p className="p text-center xl:mb-3.5 mb-3 xl:w-[70%] xl:mx-auto">At GANS Detroit, we are proud to deliver premium cannabis products that embody the spirit and resilience of our city. Our commitment to quality and craftsmanship is evident across six distinct product categories, each designed to cater to a variety of preferences and lifestyles.</p>
            <div className="md:p-6 p-4 rounded-2xl border border-gray-200 bg-white shadow">
                <Image src={'/images/ourstroy.png'} width={0}
                    height={0}
                    sizes="100vw"
                    className='w-full h-auto rounded-xl object-cove' alt="" />
                <p className="p pt-4 md:pt-6 pb-5">At GANS Detroit, we are proud to deliver premium cannabis products that embody the spirit and resilience of our city. Our commitment to quality and craftsmanship is evident across six distinct product categories, each designed to cater to a variety of preferences and lifestyles. <br /> <br />
                    From meticulously cultivated flowers to innovative infused creations, every product is crafted with care to provide an exceptional cannabis experience. Whether you're seeking relaxation, energy, or discreet enjoyment, GANS Detroit offers something for everyone. Rooted in Detroit's legacy, we are here to elevate your cannabis journey with unparalleled quality and dedication.
                    <br /> Let GANS Detroit be your trusted source for Michigans finest cannabis products.</p>
                <Link
                    className="p border border-gray-200 md:py-[14px] py-2 md:px-6 px-3 rounded-full transition-all hover:bg-gray-100 duration-300 hover:border-gray-500 block md:inline text-center"
                    href=""
                >
                    Learn more
                </Link>
            </div>

        </div>
    </div>
};

export default Section1;
