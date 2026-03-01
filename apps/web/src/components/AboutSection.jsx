import React, { useEffect, useRef, useState } from 'react';
import { motion } from 'framer-motion';
import { Award, Code, TrendingUp, Users } from 'lucide-react';

const AboutSection = () => {
    const [isVisible, setIsVisible] = useState(false);
    const sectionRef = useRef(null);

    useEffect(() => {
        const observer = new IntersectionObserver(
            ([entry]) => {
                if (entry.isIntersecting) {
                    setIsVisible(true);
                }
            },
            { threshold: 0.2 }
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

    const highlights = [
        { icon: Code, text: 'MSc Computer Science' },
        { icon: TrendingUp, text: 'Growth Marketing Expert' },
        { icon: Users, text: '50+ Happy Clients' },
        { icon: Award, text: 'Award-Winning Designs' }
    ];

    return (
        <section id="about" ref={sectionRef} className="py-20 bg-gradient-to-b from-[#0A192F] to-[#112240]">
            <div className="container mx-auto px-4 sm:px-6 lg:px-8">
                <div className="grid lg:grid-cols-2 gap-12 lg:gap-16 items-center">
                    {/* Left Column - Text */}
                    <motion.div
                        initial={{ opacity: 0, x: -50 }}
                        animate={isVisible ? { opacity: 1, x: 0 } : {}}
                        transition={{ duration: 0.8 }}
                    >
                        <span className="inline-block px-4 py-2 bg-primary/10 text-primary rounded-full text-sm font-semibold mb-6 border border-primary/20">
                            About Us
                        </span>
                        <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-white mb-6">
                            About Hustle Digital Studio
                        </h2>
                        <div className="space-y-4 text-gray-300 text-lg leading-relaxed">
                            <p>
                                Founded by Om, a Computer Science graduate with an MSc degree, Hustle Digital Studio bridges the gap between technical excellence and marketing innovation.
                            </p>
                            <p>
                                With a unique blend of software engineering expertise and digital marketing mastery, we don't just build websites—we engineer growth systems that scale.
                            </p>
                            <p>
                                Our approach combines data-driven social media strategies with robust technical execution, ensuring every project delivers measurable results and sustainable growth.
                            </p>
                            <p>
                                From startups to established businesses, we've helped over 50 clients transform their digital presence and achieve their growth objectives through strategic planning and flawless execution.
                            </p>
                        </div>

                        {/* Highlights Grid */}
                        <div className="grid grid-cols-2 gap-4 mt-8">
                            {highlights.map((item, index) => (
                                <motion.div
                                    key={index}
                                    initial={{ opacity: 0, y: 20 }}
                                    animate={isVisible ? { opacity: 1, y: 0 } : {}}
                                    transition={{ duration: 0.6, delay: 0.2 + index * 0.1 }}
                                    className="flex items-center gap-3 p-4 bg-card rounded-lg border border-border hover:border-primary/50 transition-colors"
                                >
                                    <div className="w-10 h-10 bg-primary/10 rounded-lg flex items-center justify-center">
                                        <item.icon className="w-5 h-5 text-primary" />
                                    </div>
                                    <span className="text-sm font-medium text-white">{item.text}</span>
                                </motion.div>
                            ))}
                        </div>
                    </motion.div>

                    {/* Right Column - Image */}
                    <motion.div
                        initial={{ opacity: 0, x: 50 }}
                        animate={isVisible ? { opacity: 1, x: 0 } : {}}
                        transition={{ duration: 0.8, delay: 0.2 }}
                        className="relative"
                    >
                        <div className="relative rounded-2xl overflow-hidden shadow-2xl">
                            {/* Blue Glow Effect */}
                            <div className="absolute -inset-1 bg-gradient-to-r from-primary to-blue-600 rounded-2xl blur opacity-30"></div>

                            {/* Image Container */}
                            <div className="relative bg-card rounded-2xl overflow-hidden">
                                <img
                                    src="https://images.unsplash.com/photo-1575383596664-30f4489f9786"
                                    alt="Professional founder of Hustle Digital Studio working on digital strategy"
                                    className="w-full h-auto object-cover"
                                />

                                {/* Overlay Gradient */}
                                <div className="absolute inset-0 bg-gradient-to-t from-[#0A192F]/80 via-transparent to-transparent"></div>

                                {/* Badge */}
                                <div className="absolute bottom-6 left-6 right-6">
                                    <div className="bg-card/90 backdrop-blur-sm rounded-xl p-4 border border-primary/20">
                                        <div className="flex items-center gap-3">
                                            <div className="w-12 h-12 bg-primary rounded-lg flex items-center justify-center">
                                                <Code className="w-6 h-6 text-white" />
                                            </div>
                                            <div>
                                                <div className="text-white font-semibold">Om - Founder</div>
                                                <div className="text-sm text-gray-400">MSc Computer Science</div>
                                            </div>
                                        </div>
                                    </div>
                                </div>
                            </div>
                        </div>

                        {/* Decorative Elements */}
                        <div className="absolute -top-6 -right-6 w-24 h-24 bg-primary/20 rounded-full blur-2xl"></div>
                        <div className="absolute -bottom-6 -left-6 w-32 h-32 bg-primary/10 rounded-full blur-2xl"></div>
                    </motion.div>
                </div>
            </div>
        </section>
    );
};

export default AboutSection;