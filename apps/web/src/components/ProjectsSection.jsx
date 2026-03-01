import React, { useEffect, useRef, useState } from 'react';
import { motion } from 'framer-motion';
import { ExternalLink, ArrowRight } from 'lucide-react';
import { useToast } from '@/hooks/use-toast';

const ProjectsSection = () => {
    const [isVisible, setIsVisible] = useState(false);
    const sectionRef = useRef(null);
    const { toast } = useToast();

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

    const projects = [
        {
            title: 'Doctor Appointment Booking App',
            image: 'https://images.unsplash.com/photo-1593150543200-56e05bdb018e',
            tags: ['Appointment System', 'Admin Dashboard', 'Responsive Web App', 'Database Integrated']
        },
        {
            title: 'Construction Company Corporate Website',
            image: 'https://images.unsplash.com/photo-1688362806592-68f09d35af1f',
            tags: ['Company Landing Page', 'Lead Capture', 'Modern UI', 'SEO Optimized']
        },
        {
            title: 'Salon Appointment Management Platform',
            image: 'https://images.unsplash.com/photo-1633681926019-03bd9325ec20',
            tags: ['Booking System', 'Calendar Integration', 'Business Website', 'Clean UX']
        }
    ];

    const handleViewProject = (projectTitle) => {
        toast({
            title: "🚧 Project Details Coming Soon",
            description: `Full case study for "${projectTitle}" will be available soon. Contact us to learn more!`,
        });
    };

    return (
        <section id="projects" ref={sectionRef} className="py-20 bg-[#0A192F]">
            <div className="container mx-auto px-4 sm:px-6 lg:px-8">
                {/* Section Header */}
                <motion.div
                    initial={{ opacity: 0, y: 30 }}
                    animate={isVisible ? { opacity: 1, y: 0 } : {}}
                    transition={{ duration: 0.8 }}
                    className="text-center mb-16"
                >
                    <span className="inline-block px-4 py-2 bg-primary/10 text-primary rounded-full text-sm font-semibold mb-6 border border-primary/20">
                        Our Work
                    </span>
                    <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-white mb-6">
                        Featured Projects
                    </h2>
                    <p className="text-lg text-gray-300 max-w-2xl mx-auto">
                        Selected work demonstrating execution, clarity, and performance.
                    </p>
                </motion.div>

                {/* Projects Grid */}
                <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
                    {projects.map((project, index) => (
                        <motion.div
                            key={index}
                            initial={{ opacity: 0, y: 30 }}
                            animate={isVisible ? { opacity: 1, y: 0 } : {}}
                            transition={{ duration: 0.6, delay: 0.2 + index * 0.1 }}
                            className="group relative bg-card rounded-xl overflow-hidden border border-border hover:border-primary/50 transition-all duration-300 hover:shadow-2xl hover:shadow-primary/20"
                        >
                            {/* Image Container */}
                            <div className="relative h-64 overflow-hidden">
                                <img
                                    src={project.image}
                                    alt={project.title}
                                    className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                                />
                                {/* Overlay */}
                                <div className="absolute inset-0 bg-gradient-to-t from-card via-card/50 to-transparent opacity-60 group-hover:opacity-80 transition-opacity duration-300"></div>

                                {/* View Project Button (appears on hover) */}
                                <div className="absolute inset-0 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                                    <button
                                        onClick={() => handleViewProject(project.title)}
                                        className="px-6 py-3 bg-primary text-white rounded-lg font-semibold hover:glow-blue flex items-center gap-2 transform scale-90 group-hover:scale-100 transition-transform duration-300"
                                    >
                                        View Project
                                        <ExternalLink className="w-4 h-4" />
                                    </button>
                                </div>
                            </div>

                            {/* Content */}
                            <div className="p-6">
                                <h3 className="text-xl font-bold text-white mb-4 group-hover:text-primary transition-colors duration-300">
                                    {project.title}
                                </h3>

                                {/* Tags */}
                                <div className="flex flex-wrap gap-2">
                                    {project.tags.map((tag, tagIndex) => (
                                        <span
                                            key={tagIndex}
                                            className="px-3 py-1 bg-primary/10 text-primary text-xs font-medium rounded-full border border-primary/20 hover:bg-primary/20 transition-colors duration-300"
                                        >
                                            {tag}
                                        </span>
                                    ))}
                                </div>

                                {/* Bottom Arrow */}
                                <div className="mt-6 flex items-center text-primary opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                                    <span className="text-sm font-semibold">View Details</span>
                                    <ArrowRight className="w-4 h-4 ml-2 group-hover:translate-x-1 transition-transform" />
                                </div>
                            </div>

                            {/* Glow Effect */}
                            <div className="absolute inset-0 bg-gradient-to-br from-primary/0 via-primary/0 to-primary/5 opacity-0 group-hover:opacity-100 transition-opacity duration-300 pointer-events-none"></div>
                        </motion.div>
                    ))}
                </div>

                {/* View All Projects CTA */}
                <motion.div
                    initial={{ opacity: 0, y: 30 }}
                    animate={isVisible ? { opacity: 1, y: 0 } : {}}
                    transition={{ duration: 0.8, delay: 0.6 }}
                    className="text-center mt-12"
                >
                    <button
                        onClick={() => toast({
                            title: "🚧 Portfolio Page Coming Soon",
                            description: "Our full portfolio showcase is under development. Contact us to see more projects!",
                        })}
                        className="px-8 py-4 bg-transparent text-white rounded-lg font-semibold border-2 border-primary hover:bg-primary/10 hover:scale-105 transition-all duration-300 inline-flex items-center gap-2"
                    >
                        View All Projects
                        <ArrowRight className="w-5 h-5" />
                    </button>
                </motion.div>
            </div>
        </section>
    );
};

export default ProjectsSection;