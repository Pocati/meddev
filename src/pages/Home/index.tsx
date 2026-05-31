import React from 'react';
import { Navbar } from '../../components/Navbar';
import { Hero } from '../../components/Hero';
import { Specialties } from '../../components/Specialties';
import { Footer } from '../../components/Footer';

export const Home: React.FC = () => {
    return (
        <>
            <Navbar />
            <main>
                <Hero />
                <Specialties />
            </main>
            <Footer />
        </>
    );
};