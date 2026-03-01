import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { MessageCircle, Phone } from 'lucide-react';

const FloatingActionButtons = () => {
    const [isVisible, setIsVisible] = useState(false);

    useEffect(() => {
        // Show buttons after a short delay
        const timer = setTimeout(() => {
            setIsVisible(true);
        }, 1000);

        return () => clearTimeout(timer);
    }, []);

    const buttons = [
        {
            icon: MessageCircle,
            label: 'WhatsApp',
            href: 'https://wa.me/919999999999?text=Hi%20Hustle%20Digital%20Studio,%20I%20would%20like%20to%20discuss%20a%20project',
            bgColor: 'bg-green-500',
            hoverColor: 'hover:bg-green-600',
            shadowColor: 'shadow-green-500/50'
        },
        {
            icon: Phone,
            label: 'Call',
            href: 'tel:+919999999999',
            bgColor: 'bg-primary',
            hoverColor: 'hover:bg-blue-600',
            shadowColor: 'shadow-primary/50'
        }
    ];

    return (
        <AnimatePresence>
            {isVisible && (
                <div className="fixed bottom-6 right-6 z-40 flex flex-col gap-4">
                    {buttons.map((button, index) => (
                        <motion.a
                            key={index}
                            href={button.href}
                            target={button.href.startsWith('http') ? '_blank' : '_self'}
                            rel={button.href.startsWith('http') ? 'noopener noreferrer' : ''}
                            initial={{ opacity: 0, scale: 0, x: 100 }}
                            animate={{ opacity: 1, scale: 1, x: 0 }}
                            exit={{ opacity: 0, scale: 0, x: 100 }}
                            transition={{
                                type: 'spring',
                                stiffness: 260,
                                damping: 20,
                                delay: index * 0.1
                            }}
                            whileHover={{ scale: 1.1 }}
                            whileTap={{ scale: 0.95 }}
                            className={`group relative w-14 h-14 ${button.bgColor} ${button.hoverColor} rounded-full flex items-center justify-center shadow-lg ${button.shadowColor} transition-all duration-300 hover:shadow-xl`}
                            aria-label={button.label}
                        >
                            <button.icon className="w-6 h-6 text-white" />

                            {/* Tooltip */}
                            <span className="absolute right-full mr-3 px-3 py-2 bg-gray-900 text-white text-sm font-medium rounded-lg opacity-0 group-hover:opacity-100 transition-opacity duration-300 whitespace-nowrap pointer-events-none">
                                {button.label}
                            </span>

                            {/* Pulse Animation */}
                            <span className="absolute inset-0 rounded-full animate-ping opacity-20 bg-current"></span>
                        </motion.a>
                    ))}
                </div>
            )}
        </AnimatePresence>
    );
};

export default FloatingActionButtons;