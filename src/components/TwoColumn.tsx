"use client";

import Image from "next/image";

type Props = {
  image: string;
  alt: string;
  imageLeft?: boolean;
  children: any;
  childrenClass?: any;
};

const TwoColumn = ({
  image,
  imageLeft = true,
  children,
  childrenClass,
  alt,
}: Props) => {
  return (
    <div className="md:p-6 p-4 border border-[#E5E5E5] rounded-[20px] bg-white">
      <div className="grid lg:grid-cols-2 items-center md:gap-[28px]">
        {/* <FramerWrapper
        initial={{ opacity: 0, scale: 0.5 }}
        whileInView={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.5 }}
      > */}
        <Image
          src={image}
          alt={alt}
          width={0}
          height={0}
          sizes="100vw"
          className={`w-full  h-auto rounded-[16px] object-cover mb-7 md:mb-0 ${
            imageLeft ? "order-2 md:order-1" : "order-2"
          }`}
        />
        {/* </FramerWrapper> */}

        {/* <FramerWrapper
        initial={{ opacity: 0, scale: 0.5 }}
        whileInView={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.5 }}
      > */}
        <div
          className={`flex flex-col justify-center w-full  ${
            imageLeft ? "order-2 md:order-2" : "order-2"
          } ${childrenClass}`}
        >
          {children}
        </div>
        {/* </FramerWrapper> */}
      </div>
    </div>
  );
};

export default TwoColumn;
