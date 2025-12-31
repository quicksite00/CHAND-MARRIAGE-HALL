import React, { useRef } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';

const Hero = () => {
    const targetRef = useRef(null);
    const { scrollYProgress } = useScroll({
        target: targetRef,
        offset: ["start start", "end start"]
    });

    const y = useTransform(scrollYProgress, [0, 1], ["0%", "50%"]);
    const opacity = useTransform(scrollYProgress, [0, 0.8], [1, 0]);

    return (
        <section ref={targetRef} id="hero" className="relative h-screen w-full overflow-hidden flex items-center justify-center">
            {/* Parallax Background */}
            <motion.div
                className="absolute inset-0 bg-cover bg-center"
                style={{
                    backgroundImage: "url('https://picsum.photos/id/196/1920/1080')",
                    filter: "brightness(0.4)",
                    y,
                    scale: 1.1 // Start slightly scaled up so parallax doesn't show edges
                }}
            ></motion.div>

            {/* Gradient Overlay */}
            <div className="absolute inset-0 bg-gradient-to-b from-maroon-dark/60 via-transparent to-maroon-dark/90"></div>

            {/* Content */}
            <motion.div
                style={{ opacity }}
                className="relative z-10 text-center px-4 max-w-5xl mx-auto"
            >
                <motion.div
                    initial={{ opacity: 0, y: 50 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 1, ease: "easeOut" }}
                >
                    <h2 className="font-script text-4xl md:text-6xl text-gold mb-4 drop-shadow-md">
                        Welcome to
                    </h2>
                </motion.div>

                <motion.h1
                    initial={{ opacity: 0, scale: 0.8 }}
                    animate={{ opacity: 1, scale: 1 }}
                    transition={{ duration: 1.2, delay: 0.3, ease: "easeOut" }}
                    className="font-serif text-5xl md:text-8xl lg:text-9xl font-bold text-white mb-6 tracking-tight text-shadow-3d"
                >
                    CHAND
                    <span className="block text-3xl md:text-5xl lg:text-6xl mt-2 text-gold font-normal tracking-widest uppercase">
                        Marriage Hall
                    </span>
                </motion.h1>

                <motion.div
                    initial={{ width: 0 }}
                    animate={{ width: "200px" }}
                    transition={{ duration: 1, delay: 1 }}
                    className="h-1 bg-gold mx-auto mb-8 shadow-[0_0_10px_#D4AF37]"
                ></motion.div>

                <motion.p
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    transition={{ duration: 1, delay: 1.2 }}
                    className="font-sans text-lg md:text-2xl text-cream/90 max-w-2xl mx-auto mb-10 font-light"
                >
                    A place where timeless memories are crafted in the heart of <span className="text-gold font-semibold">Phool Nagar</span>.
                </motion.p>

                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.8, delay: 1.5 }}
                    className="flex flex-col md:flex-row gap-4 justify-center"
                >
                    <a
                        href="#contact"
                        className="px-8 py-3 bg-gold text-maroon-dark font-bold font-serif uppercase tracking-widest hover:bg-white hover:text-maroon-dark transition-all duration-300 shadow-lg transform hover:-translate-y-1"
                    >
                        Book Now
                    </a>
                    <a
                        href="#services"
                        className="px-8 py-3 border-2 border-gold text-gold font-bold font-serif uppercase tracking-widest hover:bg-gold/10 transition-all duration-300"
                    >
                        Explore Services
                    </a>
                </motion.div>
            </motion.div>

            {/* Decorative Elements */}
            <motion.div
                animate={{ rotate: 360 }}
                transition={{ duration: 100, repeat: Infinity, ease: "linear" }}
                className="absolute -top-1/2 -left-1/2 w-[200%] h-[200%] border-[1px] border-white/5 rounded-full pointer-events-none"
            ></motion.div>
        </section>
    );
};

export default Hero;
