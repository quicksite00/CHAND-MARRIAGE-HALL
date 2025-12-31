import React from 'react';
import { Facebook, Instagram, Twitter, Linkedin, Youtube } from 'lucide-react';

const Footer = () => {
    const socialLinks = [
        { icon: <Facebook size={20} />, href: "#", name: "Facebook" },
        { icon: <Instagram size={20} />, href: "#", name: "Instagram" },
        { icon: <Twitter size={20} />, href: "#", name: "Twitter" },
        { icon: <Linkedin size={20} />, href: "#", name: "LinkedIn" },
        { icon: <Youtube size={20} />, href: "#", name: "YouTube" },
    ];

    return (
        <footer className="bg-black text-white pt-16 pb-8 border-t border-white/10">
            <div className="container mx-auto px-6">
                <div className="flex flex-col md:flex-row justify-between items-center mb-12">
                    <div className="text-center md:text-left mb-8 md:mb-0">
                        <h2 className="font-serif text-3xl font-bold text-gold tracking-widest mb-2">CHAND</h2>
                        <p className="font-script text-xl text-white/70">Marriage Hall</p>
                    </div>

                    <div className="flex flex-wrap justify-center gap-4">
                        {socialLinks.map((social) => (
                            <a
                                key={social.name}
                                href={social.href}
                                aria-label={social.name}
                                className="p-3 bg-white/5 rounded-full hover:bg-gold hover:text-maroon-dark transition-all duration-300 transform hover:-translate-y-1"
                            >
                                {social.icon}
                            </a>
                        ))}
                    </div>
                </div>

                <div className="border-t border-white/10 pt-8 flex flex-col md:flex-row justify-between items-center text-sm text-gray-500 font-sans">
                    <p>&copy; {new Date().getFullYear()} Chand Marriage Hall. All rights reserved.</p>
                    <div className="flex space-x-6 mt-4 md:mt-0">
                        <span className="text-gold">Owned by Umer Hayat</span>
                        <span>Phool Nagar</span>
                    </div>
                </div>
            </div>
        </footer>
    );
};

export default Footer;
