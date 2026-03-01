import React from 'react';
import { Facebook, Instagram, Linkedin, Mail, Phone, MapPin } from 'lucide-react';

const Footer = () => {
    const currentYear = new Date().getFullYear();

    const quickLinks = [
        { name: 'Home', href: '#home' },
        { name: 'About', href: '#about' },
        { name: 'Services', href: '#services' },
        { name: 'Projects', href: '#projects' },
        { name: 'Contact', href: '#contact' }
    ];

    const services = [
        'Social Media Management',
        'Website Development',
        'Content Creation',
        'Graphic Designing'
    ];

    const socialLinks = [
        { icon: Facebook, href: 'https://facebook.com', label: 'Facebook' },
        { icon: Instagram, href: 'https://instagram.com', label: 'Instagram' },
        { icon: Linkedin, href: 'https://linkedin.com', label: 'LinkedIn' }
    ];

    const scrollToSection = (e, href) => {
        e.preventDefault();
        const element = document.querySelector(href);
        if (element) {
            const offset = 80;
            const elementPosition = element.getBoundingClientRect().top;
            const offsetPosition = elementPosition + window.pageYOffset - offset;

            window.scrollTo({
                top: offsetPosition,
                behavior: 'smooth'
            });
        }
    };

    return (
        <footer className="bg-[#0A192F] border-t border-border">
            <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-12">
                {/* Main Footer Content */}
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 mb-8">
                    {/* Column 1 - Brand */}
                    <div>
                        <div className="flex items-center space-x-3 mb-4">
                            <img
                                src="/src/assets/images/logo.jpg"
                                alt="Hustle Digital Studio Logo"
                                className="w-[40px] h-[40px] rounded-[10px] object-cover"
                            />
                            <span className="text-white font-bold text-xl">Hustle Digital Studio</span>
                        </div>
                        <p className="text-gray-400 mb-6 text-sm">
                            Building Digital Growth Engines.
                        </p>
                        <div className="flex items-center gap-3">
                            {socialLinks.map((social, index) => (
                                <a
                                    key={index}
                                    href={social.href}
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    aria-label={social.label}
                                    className="w-10 h-10 bg-secondary rounded-lg flex items-center justify-center text-gray-400 hover:bg-primary hover:text-white hover:glow-blue transition-all duration-300"
                                >
                                    <social.icon className="w-5 h-5" />
                                </a>
                            ))}
                        </div>
                    </div>

                    {/* Column 2 - Quick Links */}
                    <div>
                        <h3 className="text-white font-bold text-lg mb-4">Quick Links</h3>
                        <ul className="space-y-3">
                            {quickLinks.map((link, index) => (
                                <li key={index}>
                                    <a
                                        href={link.href}
                                        onClick={(e) => scrollToSection(e, link.href)}
                                        className="text-gray-400 hover:text-primary transition-colors duration-300 text-sm"
                                    >
                                        {link.name}
                                    </a>
                                </li>
                            ))}
                        </ul>
                    </div>

                    {/* Column 3 - Our Services */}
                    <div>
                        <h3 className="text-white font-bold text-lg mb-4">Our Services</h3>
                        <ul className="space-y-3">
                            {services.map((service, index) => (
                                <li key={index}>
                                    <span className="text-gray-400 text-sm block">
                                        {service}
                                    </span>
                                </li>
                            ))}
                        </ul>
                    </div>

                    {/* Column 4 - Contact */}
                    <div>
                        <h3 className="text-white font-bold text-lg mb-4">Contact</h3>
                        <ul className="space-y-4">
                            <li className="flex items-start gap-3">
                                <Phone className="w-5 h-5 text-primary mt-0.5 flex-shrink-0" />
                                <a
                                    href="tel:9274312848"
                                    className="text-gray-400 hover:text-primary transition-colors duration-300 text-sm"
                                >
                                    +91 9274312848
                                </a>
                            </li>
                            <li className="flex items-start gap-3">
                                <Mail className="w-5 h-5 text-primary mt-0.5 flex-shrink-0" />
                                <a
                                    href="mailto:hustledigitalstudio@gmail.com"
                                    className="text-gray-400 hover:text-primary transition-colors duration-300 text-sm break-all"
                                >
                                    hustledigitalstudio@gmail.com
                                </a>
                            </li>
                            {/* <li className="flex items-start gap-3">
                                <MapPin className="w-5 h-5 text-primary mt-0.5 flex-shrink-0" />
                                <span className="text-gray-400 text-sm">
                                    Vadodara, Gujarat, India
                                </span>
                            </li> */}
                        </ul>
                    </div>
                </div>

                {/* Bottom Section */}
                <div className="border-t border-border pt-8">
                    <div className="flex flex-col md:flex-row justify-between items-center gap-4">
                        <p className="text-gray-400 text-sm text-center md:text-left">
                            © {currentYear} Hustle Digital Studio. All rights reserved.
                        </p>
                        <p className="text-gray-400 text-sm text-center md:text-right">
                            Secure. Scalable. Growth-Focused.
                        </p>
                    </div>
                </div>
            </div>
        </footer>
    );
};

export default Footer;