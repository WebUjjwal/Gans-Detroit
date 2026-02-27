import Image from "next/image";
import Link from "next/link";
import React, { useState, useEffect } from "react";
import Button from "../../../components/Button/Button";
import { motion } from "framer-motion";

const QualityProduct = () => {
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    // Simulate loading time for testing
    const timer = setTimeout(() => {
      setLoading(false);
    }, 2000); // Adjust delay as needed
    return () => clearTimeout(timer);
  }, []);

  const containerVariants = {
    hidden: { opacity: 0, y: 50 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.8, staggerChildren: 0.3 },
    },
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 50 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.8 } },
  };

  if (loading) {
    return (
      <div className="bg-black bg-[url('/images/texturebg.png')] bg-cover bg-center py-14">
        <div className="_container lg:px-28 md:px-14">
          <div className="flex items-center gap-7 text-white border border-gray-700 md:p-6 p-4 rounded-lg max-lg:flex-col">
            {/* Skeleton for image */}
            <div className="w-full sm:min-h-[520px] min-h-[300px] rounded-lg bg-gray-800 animate-pulse lg:max-w-[50%] max-w-full"></div>

            {/* Skeleton for text content */}
            <div className="w-full lg:max-w-[50%] max-w-full">
              <div className="h-8 bg-gray-800 rounded mb-5 animate-pulse"></div>
              <div className="h-4 bg-gray-800 rounded mb-3 animate-pulse"></div>
              <div className="h-4 bg-gray-800 rounded mb-3 animate-pulse"></div>
              <div className="h-4 bg-gray-800 rounded mb-8 animate-pulse"></div>
              <div className="h-10 bg-gray-800 rounded animate-pulse"></div>
            </div>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="bg-black bg-[url('/images/texturebg.png')] bg-cover bg-center py-14">
      <div className="_container lg:px-28 md:px-14">
        <motion.div
          className="flex items-center gap-7 text-white border border-gray-700 md:p-6 p-4 rounded-lg max-lg:flex-col"
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          variants={containerVariants}
        >
          <motion.div
            className="w-full sm:min-h-[520px] min-h-[300px] rounded-lg overflow-hidden lg:max-w-[50%] max-w-full relative"
            variants={itemVariants}
          >
            <Image
              src="/images/quality_pro.png"
              fill
              alt="Quality Product"
              className="w-full h-full object-cover"
            />
          </motion.div>

          <motion.div
            className="w-full lg:max-w-[50%] max-w-full"
            variants={itemVariants}
          >
            <h2 className="h2 text-white mb-5">Quality first Our Products</h2>
            <p className="mb-5 p text-white">
              At GANS Detroit, we are proud to deliver premium cannabis products
              that embody the spirit and resilience of our city. Our commitment
              to quality and craftsmanship is evident across six distinct
              product categories, each designed to cater to a variety of
              preferences and lifestyles.
            </p>
            <p className="mb-2 p text-white">
              From meticulously cultivated flowers to innovative infused
              creations, every product is crafted with care to provide an
              exceptional cannabis experience. Whether you're seeking
              relaxation, energy, or discreet enjoyment, GANS Detroit offers
              something for everyone. Rooted in Detroit's legacy, we are here to
              elevate your cannabis journey with unparalleled quality and
              dedication.
            </p>
            <p className="mb-8 p text-white">
              Let GANS Detroit be your trusted source for Michigan’s finest
              cannabis products.
            </p>

            <Link href="/">
              <Button variant="outline" children="Learn more"></Button>
            </Link>
          </motion.div>
        </motion.div>
      </div>
    </div>
  );
};

export default QualityProduct;
