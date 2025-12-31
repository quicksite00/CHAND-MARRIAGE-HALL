import React from 'react';
import { motion } from 'framer-motion';

const LoadingSpinner = () => {
    return (
        <div className="fixed inset-0 z-[100] bg-maroon-dark flex flex-col items-center justify-center">
            <div className="relative">
                {/* Outer Ring */}
                <motion.div
                    animate={{ rotate: 360 }}
                    transition={{ duration: 2, repeat: Infinity, ease: "linear" }}
                    className="w-24 h-24 rounded-full border-t-2 border-b-2 border-gold"
                ></motion.div>

                {/* Inner Ring */}
                <motion.div
                    animate={{ rotate: -360 }}
                    transition={{ duration: 3, repeat: Infinity, ease: "linear" }}
                    className="absolute inset-0 m-auto w-16 h-16 rounded-full border-r-2 border-l-2 border-white/50"
                ></motion.div>

                {/* Center Text/Logo Placeholder */}
                <div className="absolute inset-0 flex items-center justify-center">
                    <span className="font-serif text-gold font-bold text-xl">C</span>
                </div>
            </div>

            <motion.h2
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: 0.5, repeat: Infinity, repeatType: "reverse", repeatDelay: 1 }}
                className="mt-8 font-serif text-gold tracking-[0.2em] text-sm uppercase"
            >
                Loading Luxury
            </motion.h2>
        </div>
    );
};

export default LoadingSpinner;
