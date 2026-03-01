import React, { useEffect, useRef, useState } from 'react';
import { motion } from 'framer-motion';
import { MessageSquare, Phone, Mail, Send } from 'lucide-react';
import { useToast } from '@/hooks/use-toast';

const ContactSection = () => {
    const [isVisible, setIsVisible] = useState(false);
    const sectionRef = useRef(null);
    const { toast } = useToast();

    const [formData, setFormData] = useState({
        fullName: '',
        phoneNumber: '',
        serviceRequired: '',
        message: ''
    });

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

    const handleInputChange = (e) => {
        const { name, value } = e.target;
        setFormData(prev => ({
            ...prev,
            [name]: value
        }));
    };

    const handleSubmit = (e) => {
        e.preventDefault();

        // Validation
        if (!formData.fullName || !formData.phoneNumber) {
            toast({
                title: "Missing Information",
                description: "Please fill in all required fields (Name and Phone Number).",
                variant: "destructive"
            });
            return;
        }

        // Store in localStorage
        const submissions = JSON.parse(localStorage.getItem('contactSubmissions') || '[]');
        const newSubmission = {
            ...formData,
            timestamp: new Date().toISOString(),
            id: Date.now()
        };
        submissions.push(newSubmission);
        localStorage.setItem('contactSubmissions', JSON.stringify(submissions));

        // Success toast
        toast({
            title: "✅ Request Submitted Successfully!",
            description: "We've received your enquiry and will respond within 24 hours. Check your email for confirmation.",
        });

        // Reset form
        setFormData({
            fullName: '',
            phoneNumber: '',
            serviceRequired: '',
            message: ''
        });
    };

    const actionCards = [
        {
            icon: MessageSquare,
            title: 'WhatsApp Us',
            description: 'Quick response guaranteed',
            action: 'Chat Now',
            link: 'https://wa.me/919999999999?text=Hi%20Hustle%20Digital%20Studio,%20I%20would%20like%20to%20discuss%20a%20project',
            color: 'from-green-500 to-green-600'
        },
        {
            icon: Phone,
            title: 'Call Now',
            description: '+91 XXXXX XXXXX',
            action: 'Call Us',
            link: 'tel:+919999999999',
            color: 'from-primary to-blue-600'
        },
        {
            icon: Mail,
            title: 'Email Us',
            description: 'info@hustledigitalstudio.com',
            action: 'Send Email',
            link: 'mailto:info@hustledigitalstudio.com?subject=Project Enquiry',
            color: 'from-purple-500 to-purple-600'
        }
    ];

    const services = [
        'Social Media Management',
        'Website Development',
        'Content Creation',
        'Graphic Designing',
        'SEO Optimization',
        'Brand Strategy',
        'Other'
    ];

    return (
        <section id="contact" ref={sectionRef} className="py-20 bg-gradient-to-b from-[#0A192F] to-[#112240]">
            <div className="container mx-auto px-4 sm:px-6 lg:px-8">
                {/* Section Header */}
                <motion.div
                    initial={{ opacity: 0, y: 30 }}
                    animate={isVisible ? { opacity: 1, y: 0 } : {}}
                    transition={{ duration: 0.8 }}
                    className="text-center mb-16"
                >
                    <span className="inline-block px-4 py-2 bg-primary/10 text-primary rounded-full text-sm font-semibold mb-6 border border-primary/20">
                        Get In Touch
                    </span>
                    <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-white mb-6">
                        Contact Us
                    </h2>
                    <p className="text-lg text-gray-300 max-w-2xl mx-auto">
                        Ready to start your project? Let's discuss how we can help you achieve your goals.
                    </p>
                </motion.div>

                <div className="grid lg:grid-cols-2 gap-8 lg:gap-12">
                    {/* Left Column - Action Cards */}
                    <div className="space-y-6">
                        {actionCards.map((card, index) => (
                            <motion.a
                                key={index}
                                href={card.link}
                                target={card.link.startsWith('http') ? '_blank' : '_self'}
                                rel={card.link.startsWith('http') ? 'noopener noreferrer' : ''}
                                initial={{ opacity: 0, x: -30 }}
                                animate={isVisible ? { opacity: 1, x: 0 } : {}}
                                transition={{ duration: 0.6, delay: 0.2 + index * 0.1 }}
                                className="group block relative bg-card rounded-xl p-6 border border-border hover:border-primary/50 transition-all duration-300 hover:-translate-y-2 hover:shadow-xl hover:shadow-primary/20"
                            >
                                {/* Gradient Background on Hover */}
                                <div className={`absolute inset-0 bg-gradient-to-r ${card.color} opacity-0 group-hover:opacity-10 rounded-xl transition-opacity duration-300`}></div>

                                <div className="relative z-10 flex items-center gap-4">
                                    {/* Icon */}
                                    <div className={`w-14 h-14 bg-gradient-to-r ${card.color} rounded-lg flex items-center justify-center group-hover:glow-blue transition-all duration-300`}>
                                        <card.icon className="w-7 h-7 text-white" />
                                    </div>

                                    {/* Content */}
                                    <div className="flex-1">
                                        <h3 className="text-xl font-bold text-white mb-1 group-hover:text-primary transition-colors duration-300">
                                            {card.title}
                                        </h3>
                                        <p className="text-gray-400 text-sm">{card.description}</p>
                                    </div>

                                    {/* Action Button */}
                                    <div className="px-4 py-2 bg-primary/10 text-primary rounded-lg text-sm font-semibold group-hover:bg-primary group-hover:text-white transition-all duration-300">
                                        {card.action}
                                    </div>
                                </div>
                            </motion.a>
                        ))}
                    </div>

                    {/* Right Column - Contact Form */}
                    <motion.div
                        initial={{ opacity: 0, x: 30 }}
                        animate={isVisible ? { opacity: 1, x: 0 } : {}}
                        transition={{ duration: 0.8, delay: 0.4 }}
                        className="bg-card rounded-xl p-8 border border-border"
                    >
                        <h3 className="text-2xl font-bold text-white mb-2">Send Enquiry</h3>
                        <p className="text-gray-400 mb-6">We usually respond within 24 hours.</p>

                        <form onSubmit={handleSubmit} className="space-y-6">
                            {/* Full Name */}
                            <div>
                                <label htmlFor="fullName" className="block text-sm font-medium text-white mb-2">
                                    Full Name <span className="text-red-500">*</span>
                                </label>
                                <input
                                    type="text"
                                    id="fullName"
                                    name="fullName"
                                    value={formData.fullName}
                                    onChange={handleInputChange}
                                    required
                                    className="w-full px-4 py-3 bg-secondary border border-border rounded-lg text-white placeholder-gray-500 focus:border-primary focus:ring-2 focus:ring-primary/50 transition-all duration-300"
                                    placeholder="Enter your full name"
                                />
                            </div>

                            {/* Phone Number */}
                            <div>
                                <label htmlFor="phoneNumber" className="block text-sm font-medium text-white mb-2">
                                    Phone Number <span className="text-red-500">*</span>
                                </label>
                                <input
                                    type="tel"
                                    id="phoneNumber"
                                    name="phoneNumber"
                                    value={formData.phoneNumber}
                                    onChange={handleInputChange}
                                    required
                                    className="w-full px-4 py-3 bg-secondary border border-border rounded-lg text-white placeholder-gray-500 focus:border-primary focus:ring-2 focus:ring-primary/50 transition-all duration-300"
                                    placeholder="+91 XXXXX XXXXX"
                                />
                            </div>

                            {/* Service Required */}
                            <div>
                                <label htmlFor="serviceRequired" className="block text-sm font-medium text-white mb-2">
                                    Service Required
                                </label>
                                <select
                                    id="serviceRequired"
                                    name="serviceRequired"
                                    value={formData.serviceRequired}
                                    onChange={handleInputChange}
                                    className="w-full px-4 py-3 bg-secondary border border-border rounded-lg text-white focus:border-primary focus:ring-2 focus:ring-primary/50 transition-all duration-300"
                                >
                                    <option value="">Select a service</option>
                                    {services.map((service, index) => (
                                        <option key={index} value={service}>{service}</option>
                                    ))}
                                </select>
                            </div>

                            {/* Message */}
                            <div>
                                <label htmlFor="message" className="block text-sm font-medium text-white mb-2">
                                    Message
                                </label>
                                <textarea
                                    id="message"
                                    name="message"
                                    value={formData.message}
                                    onChange={handleInputChange}
                                    rows={4}
                                    className="w-full px-4 py-3 bg-secondary border border-border rounded-lg text-white placeholder-gray-500 focus:border-primary focus:ring-2 focus:ring-primary/50 transition-all duration-300 resize-none"
                                    placeholder="Tell us about your project..."
                                ></textarea>
                            </div>

                            {/* Submit Button */}
                            <button
                                type="submit"
                                className="w-full px-6 py-4 bg-gradient-to-r from-primary to-blue-600 text-white rounded-lg font-semibold hover:glow-blue hover:scale-105 transition-all duration-300 flex items-center justify-center gap-2"
                            >
                                Submit Request
                                <Send className="w-5 h-5" />
                            </button>
                        </form>
                    </motion.div>
                </div>
            </div>
        </section>
    );
};

export default ContactSection;