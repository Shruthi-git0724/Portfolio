import React from 'react';
import { motion } from 'framer-motion';
import Lottie from 'lottie-react';
import animationData from '../assets/animation.json'; // replace with your Lottie JSON

const AnimatedHome = () => {
  return (
    <motion.div
      className="flex flex-col items-center justify-center min-h-screen"
      initial={{ opacity: 0, y: -50 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 1 }}
    >
      <h1 className="text-5xl font-bold text-blue-500 mb-8">Navapet Shruthi</h1>
      <Lottie animationData={animationData} loop={true} className="w-96 h-96" />
    </motion.div>
  );
};

export default AnimatedHome;
