import React from 'react';

const About = () => {
    return (
        <section id="about" className="py-24 bg-cream text-maroon-dark relative overflow-hidden">
            {/* Immersive Background Image with Parallax Overlay (static) */}
            <div
                className="absolute inset-0 z-0 pointer-events-none opacity-10"
                style={{
                    backgroundImage:
                        "url('https://images.unsplash.com/photo-1519167758481-83f550bb49b3?auto=format&fit=crop&q=80&w=1920')",
                    backgroundSize: 'cover',
                    backgroundPosition: 'center',
                }}
            ></div>

            {/* Traditional Pattern Overlay */}
            <div
                className="absolute inset-0 opacity-5 pointer-events-none z-0"
                style={{
                    backgroundImage:
                        "url('data:image/svg+xml,%3Csvg width=\'60\' height=\'60\' viewBox=\'0 0 60 60\' xmlns=\'http://www.w3.org/2000/svg\'%3E%3Cg fill=\'none\' fill-rule=\'evenodd\'%3E%3Cg fill=\'%23800000\' fill-opacity=\'1\'%3E%3Cpath d=\'M36 34v-4h-2v4h-4v2h4v4h2v-4h4v-2h-4zm0-30V0h-2v4h-4v2h4v4h2V6h4V4h-4zM6 34v-4H4v4H0v2h4v4h2v-4h4v-2H6zM6 4V0H4v4H0v2h4v4h2V6h4V4H6z\'/%3E%3C/g%3E%3C/g%3E%3C/svg%3E')",
                }}
            ></div>

            <div className="container mx-auto px-6 relative z-10">
                <div className="text-center mb-16">
                    <h2 className="font-script text-5xl text-gold mb-2">Our Story</h2>
                    <h3 className="font-serif text-4xl font-bold uppercase tracking-widest mb-6">About Us</h3>
                    <div className="w-24 h-1 bg-maroon-dark mx-auto"></div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
                    {/* Text Content */}
                    <div className="space-y-8">
                        <p className="font-sans text-lg leading-relaxed text-gray-700">
                            Welcome to <strong className="text-maroon font-serif">Chand Marriage Hall</strong>, the premier destination for luxurious weddings and grand events in Phool Nagar. We pride ourselves on creating an ambiance that blends tradition with modern elegance.
                        </p>

                        <div className="bg-white/80 backdrop-blur-sm p-6 rounded-lg shadow-xl border-l-4 border-gold transform hover:scale-105 transition-all duration-300">
                            <div className="flex items-start space-x-4">
                                <div className="p-3 bg-maroon/10 rounded-full text-maroon">
                                    {/* User Icon Replacement */}
                                    <span style={{ fontSize: 32, display: 'inline-block', lineHeight: 1 }}>
                                        <svg width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2" /><circle cx="12" cy="7" r="4" /></svg>
                                    </span>
                                </div>
                                <div>
                                    <h4 className="font-serif text-xl font-bold text-maroon mb-1">A Legacy of Excellence</h4>
                                    <p className="font-sans text-gray-600">
                                        Owned and managed by <span className="font-bold text-gold-dark text-lg">Mr. Umer Hayat</span>, a visionary dedicated to making your special day unforgettable. His attention to detail ensures every event is a masterpiece.
                                    </p>
                                </div>
                            </div>
                        </div>

                        <div className="bg-white/80 backdrop-blur-sm p-6 rounded-lg shadow-xl border-l-4 border-gold transform hover:scale-105 transition-all duration-300">
                            <div className="flex items-start space-x-4">
                                <div className="p-3 bg-maroon/10 rounded-full text-maroon">
                                    {/* MapPin Icon Replacement */}
                                    <span style={{ fontSize: 32, display: 'inline-block', lineHeight: 1 }}>
                                        <svg width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0Z" /><circle cx="12" cy="10" r="3" /></svg>
                                    </span>
                                </div>
                                <div>
                                    <h4 className="font-serif text-xl font-bold text-maroon mb-1">Prime Location</h4>
                                    <p className="font-sans text-gray-600">
                                        Conveniently located in the heart of <span className="font-bold text-gold-dark">Phool Nagar</span>, offering easy access for you and your guests with ample parking and security.
                                    </p>
                                </div>
                            </div>
                        </div>
                    </div>

                    {/* Image Grid / Visuals */}
                    <div className="relative">
                        <div className="grid grid-cols-2 gap-4">
                            <div className="space-y-4 pt-12">
                                <img
                                    src="https://images.unsplash.com/photo-1544077960-604201fe74bc?auto=format&fit=crop&q=80&w=400"
                                    alt="Wedding Decor"
                                    className="rounded-lg shadow-2xl w-full h-64 object-cover transform hover:rotate-2 transition-transform duration-500"
                                />
                                <div className="bg-maroon p-6 rounded-lg shadow-2xl text-cream text-center">
                                    {/* Star Icon Replacement */}
                                    <span className="mx-auto mb-2 text-gold" style={{ display: 'inline-block' }}>
                                        <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2" /></svg>
                                    </span>
                                    <span className="font-serif text-2xl font-bold block">10+</span>
                                    <span className="text-sm uppercase tracking-wider">Years Experience</span>
                                </div>
                            </div>
                            <div className="space-y-4">
                                <div className="bg-gold p-6 rounded-lg shadow-2xl text-maroon-dark text-center">
                                    <span className="font-serif text-2xl font-bold block">500+</span>
                                    <span className="text-sm uppercase tracking-wider">Happy Couples</span>
                                </div>
                                <img
                                    src="https://images.unsplash.com/photo-1511285560929-80b456fea0bc?auto=format&fit=crop&q=80&w=400"
                                    alt="Hall Entrance"
                                    className="rounded-lg shadow-2xl w-full h-64 object-cover transform hover:-rotate-2 transition-transform duration-500"
                                />
                            </div>
                        </div>
                        {/* Decorative Gold Frame behind */}
                        <div className="absolute top-10 right-10 -bottom-10 -left-10 border-2 border-gold -z-10 rounded-lg opacity-50"></div>
                    </div>
                </div>
            </div>
        </section>
    );
};

export default About;
