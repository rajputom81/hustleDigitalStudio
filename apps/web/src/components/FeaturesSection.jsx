import React, { useEffect, useRef, useState } from 'react';
import { motion } from 'framer-motion';
import { BarChart3, Target, Zap, Layers } from 'lucide-react';

const FeaturesSection = () => {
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

    const features = [
        {
            icon: BarChart3,
            title: 'Data-Driven Strategy',
            description: 'Every decision backed by analytics and insights. We track, measure, and optimize continuously to ensure maximum ROI and sustainable growth.'
        },
        {
            icon: Target,
            title: 'Conversion-Focused Design',
            description: 'Beautiful designs that convert. We create user experiences optimized for engagement, retention, and revenue generation.'
        },
        {
            icon: Zap,
            title: 'Tech + Marketing Integration',
            description: 'Unique blend of technical expertise and marketing savvy. We build systems that work seamlessly together for exponential results.'
        },
        {
            icon: Layers,
            title: 'Scalable Systems',
            description: 'Solutions built to grow with you. From startup to enterprise, our infrastructure scales effortlessly to meet your evolving needs.'
        }
    ];

    return (
        <section ref={sectionRef} className="py-20 bg-gradient-to-b from-[#112240] to-[#0A192F]">
            <div className="container mx-auto px-4 sm:px-6 lg:px-8">
                {/* Section Header */}
                <motion.div
                    initial={{ opacity: 0, y: 30 }}
                    animate={isVisible ? { opacity: 1, y: 0 } : {}}
                    transition={{ duration: 0.8 }}
                    className="text-center mb-16"
                >
                    <span className="inline-block px-4 py-2 bg-primary/10 text-primary rounded-full text-sm font-semibold mb-6 border border-primary/20">
                        Our Advantages
                    </span>
                    <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-white mb-6">
                        Why Choose Hustle Digital Studio?
                    </h2>
                    <p className="text-lg text-gray-300 max-w-2xl mx-auto">
                        We combine technical excellence with strategic thinking to deliver results that matter.
                    </p>
                </motion.div>

                {/* Features Grid */}
                <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
                    {features.map((feature, index) => (
                        <motion.div
                            key={index}
                            initial={{ opacity: 0, y: 30 }}
                            animate={isVisible ? { opacity: 1, y: 0 } : {}}
                            transition={{ duration: 0.6, delay: 0.2 + index * 0.1 }}
                            className="group relative bg-card rounded-xl p-6 border border-border hover:border-primary/50 transition-all duration-300 hover:-translate-y-2 hover:shadow-xl hover:shadow-primary/10"
                        >
                            {/* Icon with Glow Circle */}
                            <div className="relative mb-6">
                                <div className="absolute inset-0 bg-primary/20 rounded-full blur-xl opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
                                <div className="relative w-16 h-16 bg-primary/10 rounded-full flex items-center justify-center group-hover:bg-primary/20 transition-colors duration-300">
                                    <feature.icon className="w-8 h-8 text-primary" />
                                </div>
                            </div>

                            {/* Title */}
                            <h3 className="text-xl font-bold text-white mb-3 group-hover:text-primary transition-colors duration-300">
                                {feature.title}
                            </h3>

                            {/* Description */}
                            <p className="text-gray-400 text-sm leading-relaxed">
                                {feature.description}
                            </p>

                            {/* Decorative Line */}
                            <div className="absolute bottom-0 left-0 w-0 h-1 bg-gradient-to-r from-primary to-blue-600 group-hover:w-full transition-all duration-500 rounded-b-xl"></div>
                        </motion.div>
                    ))}
                </div>

                {/* Bottom CTA */}
                <motion.div
                    initial={{ opacity: 0, y: 30 }}
                    animate={isVisible ? { opacity: 1, y: 0 } : {}}
                    transition={{ duration: 0.8, delay: 0.6 }}
                    className="text-center mt-16"
                >
                    <div className="inline-flex items-center gap-2 px-6 py-3 bg-primary/10 rounded-full border border-primary/20">
                        <Zap className="w-5 h-5 text-primary" />
                        <span className="text-white font-semibold">Ready to accelerate your growth?</span>
                    </div>
                </motion.div>
            </div>
        </section>
    );
};

export default FeaturesSection;