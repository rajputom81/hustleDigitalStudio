import React from 'react';
import { Helmet } from 'react-helmet';
import Header from '@/components/Header.jsx';
import HeroSection from '@/components/HeroSection.jsx';
import AboutSection from '@/components/AboutSection.jsx';
import ServicesSection from '@/components/ServicesSection.jsx';
import FeaturesSection from '@/components/FeaturesSection.jsx';
import ProjectsSection from '@/components/ProjectsSection.jsx';
import ContactSection from '@/components/ContactSection.jsx';
import Footer from '@/components/Footer.jsx';
import FloatingActionButtons from '@/components/FloatingActionButtons.jsx';
import { Toaster } from '@/components/ui/toaster';

const HomePage = () => {
    return (
        <>
            <Helmet>
                <title>Hustle Digital Studio - Build Your Brand. Engineer Your Growth.</title>
                <meta
                    name="description"
                    content="Hustle Digital Studio combines social media strategy with technical execution to build scalable digital growth systems. Expert services in website development, social media management, content creation, and graphic design."
                />
                <meta name="keywords" content="digital marketing, web development, social media management, content creation, graphic design, Vadodara, Gujarat" />
                <meta property="og:title" content="Hustle Digital Studio - Build Your Brand. Engineer Your Growth." />
                <meta property="og:description" content="We combine social media strategy with technical execution to build scalable digital growth systems." />
                <meta property="og:type" content="website" />
                <link rel="canonical" href="https://hustledigitalstudio.com" />
            </Helmet>

            <div className="min-h-screen bg-[#0A192F]">
                <Header />
                <main>
                    <HeroSection />
                    <AboutSection />
                    <ServicesSection />
                    <FeaturesSection />
                    <ProjectsSection />
                    <ContactSection />
                </main>
                <Footer />
                <FloatingActionButtons />
                <Toaster />
            </div>
        </>
    );
};

export default HomePage;