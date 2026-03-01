import React, { useState, useEffect } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { Menu, X } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

const Header = () => {
    const [isScrolled, setIsScrolled] = useState(false);
    const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
    const location = useLocation();

    useEffect(() => {
        const handleScroll = () => {
            setIsScrolled(window.scrollY > 20);
        };

        window.addEventListener('scroll', handleScroll);
        return () => window.removeEventListener('scroll', handleScroll);
    }, []);

    const navLinks = [
        { name: 'Home', href: '#home' },
        { name: 'About', href: '#about' },
        { name: 'Services', href: '#services' },
        { name: 'Projects', href: '#projects' },
        { name: 'Contact', href: '#contact' },
    ];

    const scrollToSection = (e, href) => {
        e.preventDefault();
        const element = document.querySelector(href);
        if (element) {
            const offset = 72;
            const elementPosition = element.getBoundingClientRect().top;
            const offsetPosition = elementPosition + window.pageYOffset - offset;

            window.scrollTo({
                top: offsetPosition,
                behavior: 'smooth'
            });
            setIsMobileMenuOpen(false);
        }
    };

    return (
        <header
            className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ease-in-out ${isScrolled
                ? 'bg-[#0A192F]/80 backdrop-blur-md border-b border-white/5'
                : 'bg-transparent border-b border-transparent'
                }`}
        >
            <nav className="container mx-auto px-6 lg:px-12">
                <div className="flex items-center justify-between h-[72px]">
                    {/* Logo */}
                    <Link to="/" className="flex items-center space-x-3 group outline-none">
                        <img
                            src="/src/assets/images/logo.jpg"
                            alt="Hustle Digital Studio Logo"
                            className="w-[40px] h-[40px] rounded-[10px] object-cover group-hover:shadow-[0_0_15px_rgba(59,130,246,0.5)] transition-all duration-300"
                        />
                        <span className="text-white font-semibold text-lg tracking-tight hidden sm:block group-hover:text-blue-400 transition-colors duration-300">
                            Hustle Digital
                        </span>
                        <span className="text-white font-semibold text-lg tracking-tight sm:hidden group-hover:text-blue-400 transition-colors duration-300">
                            Hustle
                        </span>
                    </Link>

                    {/* Desktop Navigation */}
                    <div className="hidden md:flex items-center space-x-10">
                        {navLinks.map((link) => (
                            <a
                                key={link.name}
                                href={link.href}
                                onClick={(e) => scrollToSection(e, link.href)}
                                className="text-gray-200 hover:text-white transition-colors duration-300 font-medium text-[15px] tracking-wide relative group py-2"
                            >
                                {link.name}
                                <span className="absolute bottom-1 left-0 w-0 h-[2px] bg-blue-500 rounded-full transition-all duration-300 ease-in-out group-hover:w-full group-hover:shadow-[0_0_8px_rgba(59,130,246,0.6)]"></span>
                            </a>
                        ))}
                    </div>

                    {/* CTA Button */}
                    <div className="hidden md:flex items-center">
                        <a
                            href="#contact"
                            onClick={(e) => scrollToSection(e, '#contact')}
                            className="px-6 py-[10px] bg-gradient-to-r from-blue-600 to-blue-500 text-white rounded-[10px] font-medium text-[15px] shadow-[0_4px_14px_0_rgba(59,130,246,0.39)] hover:shadow-[0_6px_20px_rgba(59,130,246,0.23)] hover:-translate-y-0.5 transition-all duration-300 ease-in-out"
                        >
                            Work With Us
                        </a>
                    </div>

                    {/* Mobile Menu Button */}
                    <button
                        onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
                        className="md:hidden text-gray-200 hover:text-white p-2 hover:bg-white/5 rounded-lg transition-colors"
                        aria-label="Toggle menu"
                    >
                        {isMobileMenuOpen ? <X size={24} strokeWidth={2} /> : <Menu size={24} strokeWidth={2} />}
                    </button>
                </div>
            </nav>

            {/* Mobile Menu Drawer */}
            <AnimatePresence>
                {isMobileMenuOpen && (
                    <>
                        {/* Backdrop */}
                        <motion.div
                            initial={{ opacity: 0 }}
                            animate={{ opacity: 1 }}
                            exit={{ opacity: 0 }}
                            onClick={() => setIsMobileMenuOpen(false)}
                            className="fixed inset-0 bg-[#0A192F]/60 backdrop-blur-md md:hidden"
                            style={{ top: '72px' }}
                        />

                        {/* Drawer */}
                        <motion.div
                            initial={{ opacity: 0, y: -10 }}
                            animate={{ opacity: 1, y: 0 }}
                            exit={{ opacity: 0, y: -10 }}
                            transition={{ duration: 0.2 }}
                            className="fixed left-0 right-0 top-[72px] bg-[#0A192F]/95 backdrop-blur-xl border-b border-white/5 md:hidden shadow-2xl"
                        >
                            <div className="flex flex-col px-6 py-6 space-y-5">
                                {navLinks.map((link) => (
                                    <a
                                        key={link.name}
                                        href={link.href}
                                        onClick={(e) => scrollToSection(e, link.href)}
                                        className="text-gray-200 hover:text-white transition-colors duration-300 font-medium text-lg tracking-wide"
                                    >
                                        {link.name}
                                    </a>
                                ))}
                                <div className="pt-4 mt-2 border-t border-white/5">
                                    <a
                                        href="#contact"
                                        onClick={(e) => scrollToSection(e, '#contact')}
                                        className="block w-full py-3 bg-gradient-to-r from-blue-600 to-blue-500 text-white rounded-[10px] font-medium text-center shadow-[0_4px_14px_0_rgba(59,130,246,0.39)] hover:shadow-[0_6px_20px_rgba(59,130,246,0.23)] transition-all duration-300"
                                    >
                                        Work With Us
                                    </a>
                                </div>
                            </div>
                        </motion.div>
                    </>
                )}
            </AnimatePresence>
        </header>
    );
};

export default Header;