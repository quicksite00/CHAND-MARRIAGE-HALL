import React, { useState, useRef } from 'react';
import { Phone, Mail, MapPin, Send, AlertCircle, CheckCircle } from 'lucide-react';
import { motion, useScroll, useTransform } from 'framer-motion';

const Contact = () => {
    const containerRef = useRef(null);
    const { scrollYProgress } = useScroll({
        target: containerRef,
        offset: ["start end", "end start"]
    });

    const bgY = useTransform(scrollYProgress, [0, 1], ["0%", "25%"]);

    const [formState, setFormState] = useState({
        name: '',
        email: '',
        phone: '',
        date: '',
        message: ''
    });

    const [errors, setErrors] = useState({});
    const [touched, setTouched] = useState({});

    const validate = (name, value) => {
        let error = "";
        switch (name) {
            case 'name':
                if (!value.trim()) error = "Name is required";
                break;
            case 'phone':
                if (!value.trim()) error = "Phone number is required";
                else if (!/^\d{10,12}$/.test(value.replace(/[- ]/g, ''))) error = "Please enter a valid phone number";
                break;
            case 'date':
                if (!value) error = "Date is required";
                else if (new Date(value) < new Date()) error = "Date cannot be in the past";
                break;
            case 'email':
                if (value && !/\S+@\S+\.\S+/.test(value)) error = "Please enter a valid email";
                break;
            default:
                break;
        }
        return error;
    };

    const handleChange = (e) => {
        const { name, value } = e.target;
        setFormState({ ...formState, [name]: value });

        if (touched[name]) {
            setErrors({ ...errors, [name]: validate(name, value) });
        }
    };

    const handleBlur = (e) => {
        const { name, value } = e.target;
        setTouched({ ...touched, [name]: true });
        setErrors({ ...errors, [name]: validate(name, value) });
    };

    const handleSubmit = (e) => {
        e.preventDefault();

        // Validate all fields
        const newErrors = {};
        Object.keys(formState).forEach(key => {
            const error = validate(key, formState[key]);
            if (error) newErrors[key] = error;
        });

        if (Object.keys(newErrors).length > 0) {
            setErrors(newErrors);
            setTouched({ name: true, phone: true, date: true, email: true, message: true });
            return;
        }

        alert(`Thank you, ${formState.name}! We have received your inquiry for ${formState.date}. We will contact you shortly.`);
    };

    return (
        <section ref={containerRef} id="contact" className="py-24 bg-maroon-dark relative overflow-hidden">
            {/* Immersive Realistic Background with Parallax */}
            <motion.div
                className="absolute inset-0 z-0 opacity-10 pointer-events-none"
                style={{
                    y: bgY,
                    backgroundImage: "url('https://images.unsplash.com/photo-1519741497674-611481863552?auto=format&fit=crop&q=80&w=1920')",
                    backgroundSize: 'cover',
                    backgroundPosition: 'center',
                }}
            ></motion.div>

            {/* Decorative blurred circles */}
            <div className="absolute top-0 right-0 w-96 h-96 bg-gold/10 rounded-full blur-3xl -translate-y-1/2 translate-x-1/2"></div>
            <div className="absolute bottom-0 left-0 w-96 h-96 bg-gold/5 rounded-full blur-3xl translate-y-1/2 -translate-x-1/2"></div>

            <div className="container mx-auto px-6 relative z-10">
                <div className="bg-white/5 backdrop-blur-lg border border-white/10 rounded-2xl overflow-hidden shadow-2xl">
                    <div className="grid grid-cols-1 lg:grid-cols-2">

                        {/* Contact Info Side */}
                        <div className="p-10 md:p-14 bg-maroon-light relative overflow-hidden">
                            <div className="absolute inset-0 bg-[url('https://www.transparenttextures.com/patterns/cubes.png')] opacity-10"></div>

                            <motion.div
                                initial={{ opacity: 0, x: -30 }}
                                whileInView={{ opacity: 1, x: 0 }}
                                viewport={{ once: true }}
                                transition={{ duration: 0.8 }}
                            >
                                <h3 className="font-script text-4xl text-gold mb-2">Get in Touch</h3>
                                <h2 className="font-serif text-3xl md:text-4xl text-white font-bold mb-8">Book Your Date</h2>

                                <div className="space-y-8">
                                    <div className="flex items-start space-x-4 group">
                                        <div className="p-4 bg-gold/10 rounded-lg group-hover:bg-gold transition-colors duration-300">
                                            <MapPin className="text-gold group-hover:text-maroon-dark transition-colors" size={24} />
                                        </div>
                                        <div>
                                            <h4 className="text-gold font-serif text-xl mb-1">Visit Us</h4>
                                            <p className="text-gray-300 font-sans">Chand Marriage Hall,<br />Main Road, Phool Nagar</p>
                                        </div>
                                    </div>

                                    <div className="flex items-start space-x-4 group">
                                        <div className="p-4 bg-gold/10 rounded-lg group-hover:bg-gold transition-colors duration-300">
                                            <Phone className="text-gold group-hover:text-maroon-dark transition-colors" size={24} />
                                        </div>
                                        <div>
                                            <h4 className="text-gold font-serif text-xl mb-1">Call Us</h4>
                                            <p className="text-gray-300 font-sans">
                                                Mr. Umer Hayat<br />
                                                +92 300 1234567
                                            </p>
                                        </div>
                                    </div>

                                    <div className="flex items-start space-x-4 group">
                                        <div className="p-4 bg-gold/10 rounded-lg group-hover:bg-gold transition-colors duration-300">
                                            <Mail className="text-gold group-hover:text-maroon-dark transition-colors" size={24} />
                                        </div>
                                        <div>
                                            <h4 className="text-gold font-serif text-xl mb-1">Email Us</h4>
                                            <p className="text-gray-300 font-sans">info@chandmarriagehall.com</p>
                                        </div>
                                    </div>
                                </div>

                                <div className="mt-12 pt-8 border-t border-white/10">
                                    <p className="font-serif italic text-white/60">"We make your dreams come true."</p>
                                </div>
                            </motion.div>
                        </div>

                        {/* Booking Form Side */}
                        <div className="p-10 md:p-14 bg-white">
                            <motion.form
                                onSubmit={handleSubmit}
                                initial={{ opacity: 0, x: 30 }}
                                whileInView={{ opacity: 1, x: 0 }}
                                viewport={{ once: true }}
                                transition={{ duration: 0.8 }}
                                className="space-y-6"
                                noValidate
                            >
                                <div>
                                    <label htmlFor="name" className="block text-sm font-bold text-maroon-dark uppercase tracking-wider mb-2">
                                        Your Name <span className="text-red-500">*</span>
                                    </label>
                                    <div className="relative">
                                        <input
                                            type="text"
                                            id="name"
                                            name="name"
                                            value={formState.name}
                                            onChange={handleChange}
                                            onBlur={handleBlur}
                                            className={`w-full px-4 py-3 bg-gray-50 border-b-2 outline-none transition-colors text-gray-800 ${errors.name ? 'border-red-500 bg-red-50' : touched.name ? 'border-green-500' : 'border-gray-200 focus:border-gold'
                                                }`}
                                            placeholder="Enter your full name"
                                        />
                                        {touched.name && !errors.name && <CheckCircle size={18} className="absolute right-3 top-3 text-green-500" />}
                                        {errors.name && <AlertCircle size={18} className="absolute right-3 top-3 text-red-500" />}
                                    </div>
                                    {errors.name && <p className="text-red-500 text-xs mt-1">{errors.name}</p>}
                                </div>

                                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                                    <div>
                                        <label htmlFor="phone" className="block text-sm font-bold text-maroon-dark uppercase tracking-wider mb-2">
                                            Phone Number <span className="text-red-500">*</span>
                                        </label>
                                        <div className="relative">
                                            <input
                                                type="tel"
                                                id="phone"
                                                name="phone"
                                                value={formState.phone}
                                                onChange={handleChange}
                                                onBlur={handleBlur}
                                                className={`w-full px-4 py-3 bg-gray-50 border-b-2 outline-none transition-colors text-gray-800 ${errors.phone ? 'border-red-500 bg-red-50' : touched.phone ? 'border-green-500' : 'border-gray-200 focus:border-gold'
                                                    }`}
                                                placeholder="0300-XXXXXXX"
                                            />
                                            {touched.phone && !errors.phone && <CheckCircle size={18} className="absolute right-3 top-3 text-green-500" />}
                                        </div>
                                        {errors.phone && <p className="text-red-500 text-xs mt-1">{errors.phone}</p>}
                                    </div>
                                    <div>
                                        <label htmlFor="date" className="block text-sm font-bold text-maroon-dark uppercase tracking-wider mb-2">
                                            Event Date <span className="text-red-500">*</span>
                                        </label>
                                        <div className="relative">
                                            <input
                                                type="date"
                                                id="date"
                                                name="date"
                                                value={formState.date}
                                                onChange={handleChange}
                                                onBlur={handleBlur}
                                                className={`w-full px-4 py-3 bg-gray-50 border-b-2 outline-none transition-colors text-gray-800 ${errors.date ? 'border-red-500 bg-red-50' : touched.date ? 'border-green-500' : 'border-gray-200 focus:border-gold'
                                                    }`}
                                            />
                                        </div>
                                        {errors.date && <p className="text-red-500 text-xs mt-1">{errors.date}</p>}
                                    </div>
                                </div>

                                <div>
                                    <label htmlFor="email" className="block text-sm font-bold text-maroon-dark uppercase tracking-wider mb-2">Email Address</label>
                                    <div className="relative">
                                        <input
                                            type="email"
                                            id="email"
                                            name="email"
                                            value={formState.email}
                                            onChange={handleChange}
                                            onBlur={handleBlur}
                                            className={`w-full px-4 py-3 bg-gray-50 border-b-2 outline-none transition-colors text-gray-800 ${errors.email ? 'border-red-500 bg-red-50' : touched.email && formState.email ? 'border-green-500' : 'border-gray-200 focus:border-gold'
                                                }`}
                                            placeholder="email@example.com (Optional)"
                                        />
                                    </div>
                                    {errors.email && <p className="text-red-500 text-xs mt-1">{errors.email}</p>}
                                </div>

                                <div>
                                    <label htmlFor="message" className="block text-sm font-bold text-maroon-dark uppercase tracking-wider mb-2">Message / Requirements</label>
                                    <textarea
                                        id="message"
                                        name="message"
                                        rows={4}
                                        value={formState.message}
                                        onChange={handleChange}
                                        className="w-full px-4 py-3 bg-gray-50 border-b-2 border-gray-200 focus:border-gold outline-none transition-colors text-gray-800 resize-none"
                                        placeholder="Tell us about your event details..."
                                    ></textarea>
                                </div>

                                <button
                                    type="submit"
                                    className="w-full py-4 bg-maroon-dark text-white font-bold font-serif uppercase tracking-widest hover:bg-gold hover:text-maroon-dark transition-all duration-300 shadow-lg flex items-center justify-center gap-2 group disabled:opacity-70 disabled:cursor-not-allowed"
                                    disabled={Object.keys(errors).length > 0}
                                >
                                    <span>Send Inquiry</span>
                                    <Send size={18} className="group-hover:translate-x-1 transition-transform" />
                                </button>
                            </motion.form>
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
};

export default Contact;
