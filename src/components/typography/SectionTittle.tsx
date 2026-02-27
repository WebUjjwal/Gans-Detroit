import React from "react";
import { motion } from "framer-motion"; // Import Framer Motion

const SectionTittle = ({ heading, descrip }: any) => {
  const containerVariants = {
    hidden: { opacity: 0, y: 50 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.8, staggerChildren: 0.3 },
    },
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.8 } },
  };

  return (
    <motion.div
      className="w-full max-w-[830px] mx-auto text-center mb-8 px-[14px]"
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true }}
      variants={containerVariants}
    >
      <motion.h2 className="h2 mb-4" variants={itemVariants}>
        {heading}
      </motion.h2>

      <motion.p className="p font-light" variants={itemVariants}>
        {descrip}
      </motion.p>
    </motion.div>
  );
};

export default SectionTittle;
