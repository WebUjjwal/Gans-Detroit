"use client";

import React, { useEffect, useRef } from "react";
import BannerSlider from "./components/BannerSlider";
import QualityProduct from "./components/QualityProduct";
import SectionTittle from "../../components/typography/SectionTittle";
import PremiumCard from "../../components/Card/PremiumCard";
import Link from "next/link";
import FeaturesSlider from "./components/FeaturedSlider";
import FindDispensary from "../reuseable-ui/FindDispensary/FindDispensary";
import PremiumSlider from "./components/PremiumSlider";
import Button from "../../components/Button/Button";
import { motion, useAnimation } from "framer-motion";
import { useInView } from "framer-motion";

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

const HomeUI = () => {
  const ref = useRef(null);
  const controls = useAnimation();
  const isInView = useInView(ref, { once: true }); // Ensures animation triggers only once

  useEffect(() => {
    if (isInView) {
      controls.start("visible");
    }
  }, [isInView, controls]);

  const containerVariants = {
    hidden: { opacity: 0, y: 50 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { staggerChildren: 0.2, delayChildren: 0.2 },
    },
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: { opacity: 1, y: 0 },
  };

  return (
    <>
      <BannerSlider />

      <QualityProduct />

      <div className="py-5 md:py-12">
        <SectionTittle
          heading="Our Premium Cannabis Selection"
          descrip="We deliver premium cannabis crafted with care and rooted in Detroit’s
        spirit. Explore our collection and experience the difference."
        />

        <div className="_container" ref={ref}>
          <motion.div
            className="sm:grid xl:grid-cols-6 lg:grid-cols-4 md:grid-cols-3 sm:grid-cols-2 grid-cols-1 hidden gap-4"
            initial="hidden"
            animate={controls}
            variants={containerVariants}
          >
            {PremiumCardData.map(({ _id, icon, tittle, descrip }) => (
              <motion.div key={_id} variants={itemVariants}>
                <PremiumCard icon={icon} tittle={tittle} descrip={descrip} />
              </motion.div>
            ))}
          </motion.div>
          <div className="sm:hidden block">
            <PremiumSlider />
          </div>
        </div>
      </div>

      <div className="py-4 md:py-8 bg-gray-50">
        <div className="_container">
          <div className="flex lg:items-center lg:justify-between mb-8 max-[991px]:flex-col max-lg:gap-4">
            <motion.div
              className="w-full lg:max-w-[789px] max-w-full"
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true }}
              variants={containerVariants}
            >
              {/* Animated Heading */}
              <motion.h2 className="h2 mb-4" variants={itemVariants}>
                Featured products
              </motion.h2>

              <motion.p className="p font-light" variants={itemVariants}>
                We deliver premium cannabis crafted with care and rooted in
                Detroit’s spirit. Explore our collection and experience the
                difference.
              </motion.p>
            </motion.div>

            <motion.div
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true }}
              variants={containerVariants}
            >
              <motion.div variants={itemVariants}>
                <Button
                  cls="!border border-gray-200 hover:border-transparent transition-all"
                  variant="secondary"
                  children="View all"
                ></Button>
              </motion.div>
            </motion.div>
          </div>

          <FeaturesSlider />
        </div>
      </div>

      <div className="py-5 md:py-10 _container bg-gray-50 md:bg-transparent">
        <SectionTittle
          heading="Find Gans Detroit in your Favourite Dispensary"
          descrip="We deliver premium cannabis crafted with care and rooted in Detroit’s spirit. Explore our collection and experience the difference."
        />
        <FindDispensary />
      </div>
    </>
  );
};

export default HomeUI;
