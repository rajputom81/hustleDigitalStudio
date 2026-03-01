import React, { useEffect, useRef, useState } from 'react';
import { motion } from 'framer-motion';
import { Share2, Code2, Video, Palette } from 'lucide-react';

const ServicesSection = () => {
    const [isVisible, setIsVisible] = useState(false);
    const sectionRef = useRef(null);

    useEffect(() => {
        const observer = new IntersectionObserver(
            ([entry]) => {
                if (entry.isIntersecting) {
                    setIsVisible(true);
                }
            },
            { threshold: 0.1 }
        );

        if (sectionRef.current) {
            observer.observe(sectionRef.current);
        }

        return () => {
            if (sectionRef.current) {
                observer.unobserve(sectionRef.current);
            }
        };
    }, []);

    const services = [
        {
            icon: Share2,
            title: 'Social Media Management',
            description: 'Strategic content planning, community engagement, and data-driven campaigns that build authentic connections and drive measurable growth across all platforms.'
        },
        {
            icon: Code2,
            title: 'Website Development',
            description: 'Custom-built, responsive websites with modern design, optimized performance, and seamless user experience. From landing pages to complex web applications.'
        },
        {
            icon: Video,
            title: 'Content Creation',
            description: 'Compelling visual and written content that tells your brand story, engages your audience, and converts viewers into loyal customers.'
        },
        {
            icon: Palette,
            title: 'Graphic Designing',
            description: 'Eye-catching designs for social media, marketing materials, brand identity, and digital assets that make your brand stand out from the competition.'
        }
    ];

    return (
        <section id="services" ref={sectionRef} className="py-20 bg-[#0A192F]">
            <div className="container mx-auto px-4 sm:px-6 lg:px-8">
                {/* Section Header */}
                <motion.div
                    initial={{ opacity: 0, y: 30 }}
                    animate={isVisible ? { opacity: 1, y: 0 } : {}}
                    transition={{ duration: 0.8 }}
                    className="text-center mb-16"
                >
                    <span className="inline-block px-4 py-2 bg-primary/10 text-primary rounded-full text-sm font-semibold mb-6 border border-primary/20">
                        What We Offer
                    </span>
                    <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-white mb-6">
                        Our Services
                    </h2>
                    <p className="text-lg text-gray-300 max-w-2xl mx-auto">
                        Comprehensive digital solutions designed to accelerate your growth and maximize your online presence.
                    </p>
                </motion.div>

                {/* Services Grid */}
                <div className="grid md:grid-cols-2 gap-6 lg:gap-8">
                    {services.map((service, index) => (
                        <motion.div
                            key={index}
                            initial={{ opacity: 0, y: 30 }}
                            animate={isVisible ? { opacity: 1, y: 0 } : {}}
                            transition={{ duration: 0.6, delay: 0.2 + index * 0.1 }}
                            className="group relative bg-[#111827] rounded-xl p-8 border border-border hover:border-primary/50 transition-all duration-300 hover:scale-105 hover:shadow-xl hover:shadow-primary/20"
                        >
                            {/* Glow Effect on Hover */}
                            <div className="absolute inset-0 bg-gradient-to-br from-primary/5 to-transparent rounded-xl opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>

                            {/* Content */}
                            <div className="relative z-10">
                                {/* Icon */}
                                <div className="w-14 h-14 bg-primary/10 rounded-lg flex items-center justify-center mb-6 group-hover:bg-primary/20 group-hover:glow-blue transition-all duration-300">
                                    <service.icon className="w-7 h-7 text-primary" />
                                </div>

                                {/* Title */}
                                <h3 className="text-xl font-bold text-white mb-4 group-hover:text-primary transition-colors duration-300">
                                    {service.title}
                                </h3>

                                {/* Description */}
                                <p className="text-gray-400 leading-relaxed">
                                    {service.description}
                                </p>

                                {/* Hover Arrow */}
                                <div className="mt-6 flex items-center text-primary opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                                    <span className="text-sm font-semibold">Learn More</span>
                                    <svg className="w-4 h-4 ml-2 group-hover:translate-x-1 transition-transform" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                                    </svg>
                                </div>
                            </div>
                        </motion.div>
                    ))}
                </div>
            </div>
        </section>
    );
};

export default ServicesSection;