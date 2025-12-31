import React, { useRef } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';

const ServiceCard = ({ title, description, realisticIconUrl, imgUrl, delay }) => {
    return (
        <motion.div
            initial={{ opacity: 0, y: 50 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay }}
            className="group relative h-96 w-full perspective-1000"
        >
            {/* Card Container */}
            <div className="relative w-full h-full duration-700 transform-style-3d group-hover:rotate-y-180 transition-transform group-hover:scale-105">

                {/* Front Side */}
                <div className="absolute inset-0 w-full h-full bg-white rounded-xl shadow-xl overflow-hidden backface-hidden border border-gold/20">
                    <div className="h-2/3 overflow-hidden relative">
                        <img src={imgUrl} alt={title} className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110" />
                        <div className="absolute inset-0 bg-gradient-to-t from-maroon-dark/80 to-transparent"></div>
                    </div>
                    <div className="h-1/3 p-6 bg-maroon-dark flex items-center justify-between relative overflow-hidden">
                        <div className="absolute -right-4 -bottom-4 opacity-5 rotate-12 transform scale-150 pointer-events-none">
                            <img src={realisticIconUrl} alt="bg-icon" className="w-24 h-24 object-contain grayscale" />
                        </div>
                        <div>
                            <h3 className="text-xl font-serif font-bold text-gold tracking-wider">{title}</h3>
                            <div className="w-12 h-0.5 bg-white/30 mt-2"></div>
                        </div>
                        <div className="w-12 h-12 rounded-full border border-gold/50 overflow-hidden bg-white shadow-inner flex items-center justify-center p-1">
                            <img src={realisticIconUrl} alt={title} className="w-full h-full object-cover rounded-full" />
                        </div>
                    </div>
                </div>

                {/* Back Side */}
                <div className="absolute inset-0 w-full h-full bg-gold rounded-xl shadow-xl overflow-hidden backface-hidden rotate-y-180 flex flex-col items-center justify-center p-8 text-center border-4 border-maroon-dark/10">
                    {/* Background pattern on back */}
                    <div className="absolute inset-0 opacity-10 bg-[url('https://www.transparenttextures.com/patterns/cubes.png')]"></div>

                    <div className="relative z-10">
                        <div className="inline-block w-20 h-20 bg-maroon-dark rounded-full mb-6 shadow-xl transform group-hover:scale-110 transition-transform duration-500 delay-100 overflow-hidden border-2 border-gold">
                            <img src={realisticIconUrl} alt={title} className="w-full h-full object-cover" />
                        </div>
                        <h3 className="text-2xl font-serif font-bold text-maroon-dark mb-4">{title}</h3>
                        <p className="font-sans text-maroon-dark/90 font-medium leading-relaxed">
                            {description}
                        </p>
                        <div className="mt-6">
                            <a href="#contact" className="inline-block px-4 py-2 bg-maroon-dark text-white text-sm uppercase tracking-widest hover:bg-white hover:text-maroon-dark transition-colors border border-maroon-dark">
                                Inquire
                            </a>
                        </div>
                    </div>
                </div>
            </div>
        </motion.div>
    );
};

const Services = () => {
    const containerRef = useRef(null);
    const { scrollYProgress } = useScroll({
        target: containerRef,
        offset: ["start end", "end start"]
    });

    const bgY = useTransform(scrollYProgress, [0, 1], ["0%", "20%"]);

    const services = [
        {
            title: "Royal Catering",
            description: "Exquisite cuisines prepared by top chefs. From traditional Pakistani feasts to continental delights.",
            realisticIconUrl: "https://images.unsplash.com/photo-1555244162-803834f70033?auto=format&fit=crop&q=80&w=150",
            imgUrl: "https://images.unsplash.com/photo-1519225421980-715cb0215aed?auto=format&fit=crop&q=80&w=600",
        },
        {
            title: "Floral Decor",
            description: "Breathtaking floral arrangements and stage designs custom tailored to your theme.",
            realisticIconUrl: "https://images.unsplash.com/photo-1526047932273-341f2a7631f9?auto=format&fit=crop&q=80&w=150",
            imgUrl: "https://images.unsplash.com/photo-1523438885200-e635ba2c371e?auto=format&fit=crop&q=80&w=600",
        },
        {
            title: "Event Lighting",
            description: "Mood lighting, chandeliers, and spotlights to create the perfect dramatic atmosphere.",
            realisticIconUrl: "https://images.unsplash.com/photo-1513519245088-0e12902e5a38?auto=format&fit=crop&q=80&w=150",
            imgUrl: "https://images.unsplash.com/photo-1510076857177-7470076d4098?auto=format&fit=crop&q=80&w=600",
        },
        {
            title: "Photography",
            description: "Capture every moment with our partnered professional photographers and videographers.",
            realisticIconUrl: "https://images.unsplash.com/photo-1516035069371-29a1b244cc32?auto=format&fit=crop&q=80&w=150",
            imgUrl: "https://images.unsplash.com/photo-1511285560929-80b456fea0bc?auto=format&fit=crop&q=80&w=600",
        },
        {
            title: "Luxury Seating",
            description: "Comfortable and elegant seating arrangements for VIPs and all your guests.",
            realisticIconUrl: "https://images.unsplash.com/photo-1517705008128-361805f42e86?auto=format&fit=crop&q=80&w=150",
            imgUrl: "https://images.unsplash.com/photo-1469334031218-e382a71b716b?auto=format&fit=crop&q=80&w=600",
        },
        {
            title: "Sound System",
            description: "Crystal clear audio and DJ services to keep the celebration alive.",
            realisticIconUrl: "https://images.unsplash.com/photo-1470225620780-dba8ba36b745?auto=format&fit=crop&q=80&w=150",
            imgUrl: "https://images.unsplash.com/photo-1516280440614-37939bbacd81?auto=format&fit=crop&q=80&w=600",
        },
    ];

    return (
        <section ref={containerRef} id="services" className="py-24 bg-neutral-900 text-cream relative overflow-hidden">
            {/* Background Sub-image with Parallax */}
            <motion.div
                className="absolute inset-0 z-0 opacity-10 grayscale brightness-50 pointer-events-none"
                style={{
                    y: bgY,
                    backgroundImage: "url('https://images.unsplash.com/photo-1469334031218-e382a71b716b?auto=format&fit=crop&q=80&w=1920')",
                    backgroundSize: 'cover',
                    backgroundPosition: 'center',
                }}
            ></motion.div>

            <div className="absolute top-0 left-0 w-full h-px bg-gradient-to-r from-transparent via-gold to-transparent opacity-50 z-10"></div>

            <div className="container mx-auto px-6 relative z-10">
                <motion.div
                    initial={{ opacity: 0, y: 30 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    className="text-center mb-20"
                >
                    <h2 className="font-script text-5xl text-gold mb-2">What We Offer</h2>
                    <h3 className="font-serif text-4xl font-bold uppercase tracking-widest text-white mb-6">Our Services</h3>
                    <p className="max-w-2xl mx-auto text-gray-400 font-sans">
                        Every detail is handled with care. We provide a full range of services to ensure your event at Chand Marriage Hall is flawless.
                    </p>
                </motion.div>

                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 md:gap-12">
                    {services.map((service, index) => (
                        <ServiceCard
                            key={index}
                            {...service}
                            delay={index * 0.1}
                        />
                    ))}
                </div>
            </div>
        </section>
    );
};

export default Services;
