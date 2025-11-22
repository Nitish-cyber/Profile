import React, { useState, useEffect } from 'react';
import { Link as ScrollLink } from 'react-scroll';
import { motion } from 'framer-motion';
import { cvData } from '../cvData';

const TypingEffect = ({ words }) => {
    const [index, setIndex] = useState(0);
    const [subIndex, setSubIndex] = useState(0);
    const [reverse, setReverse] = useState(false);
    const [blink, setBlink] = useState(true);

    useEffect(() => {
        const timeout2 = setTimeout(() => {
            setBlink((prev) => !prev);
        }, 500);
        return () => clearTimeout(timeout2);
    }, [blink]);

    useEffect(() => {
        if (index === words.length) return;

        if (subIndex === words[index].length + 1 && !reverse) {
            setTimeout(() => setReverse(true), 1000);
            return;
        }

        if (subIndex === 0 && reverse) {
            setReverse(false);
            setIndex((prev) => (prev + 1) % words.length);
            return;
        }

        const timeout = setTimeout(() => {
            setSubIndex((prev) => prev + (reverse ? -1 : 1));
        }, Math.max(reverse ? 75 : subIndex === words[index].length ? 1000 : 150, parseInt(Math.random() * 350)));

        return () => clearTimeout(timeout);
    }, [subIndex, index, reverse, words]);

    return (
        <span className="inline-block min-w-[200px]">
            {`${words[index].substring(0, subIndex)}${blink ? "|" : " "}`}
        </span>
    );
};

const Hero = () => {
    return (
        <section id="home" className="min-h-screen flex flex-col justify-center relative overflow-hidden px-6 md:px-12 lg:px-24">
            {/* Animated Background Blobs */}
            <div className="absolute top-0 -right-40 w-96 h-96 bg-primary/20 rounded-full mix-blend-multiply filter blur-3xl opacity-70 animate-blob"></div>
            <div className="absolute top-0 -left-40 w-96 h-96 bg-secondary/20 rounded-full mix-blend-multiply filter blur-3xl opacity-70 animate-blob animation-delay-2000"></div>
            <div className="absolute -bottom-40 left-20 w-96 h-96 bg-purple-500/20 rounded-full mix-blend-multiply filter blur-3xl opacity-70 animate-blob animation-delay-4000"></div>

            <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.8 }}
                className="relative z-10"
            >
                <div className="inline-block px-4 py-2 rounded-full bg-white/50 dark:bg-slate-800/50 backdrop-blur-sm border border-slate-200 dark:border-slate-700 mb-6">
                    <span className="bg-clip-text text-transparent bg-gradient-to-r from-primary to-secondary font-bold tracking-wider text-sm">
                        HELLO, I'M
                    </span>
                </div>

                <h1 className="text-6xl md:text-8xl font-bold mb-6 text-slate-900 dark:text-white tracking-tight">
                    {cvData.personal.name.split(' ')[0]} <span className="text-slate-400 dark:text-slate-600">{cvData.personal.name.split(' ')[1]}</span>
                </h1>

                <h2 className="text-2xl md:text-4xl text-slate-600 dark:text-slate-300 mb-8 h-12 font-light">
                    I am a <span className="text-primary font-semibold"><TypingEffect words={["Researcher", "Full Stack Developer", "Educator", "Ph.D. Scholar"]} /></span>
                </h2>

                <p className="max-w-2xl text-lg md:text-xl leading-relaxed mb-10 text-slate-600 dark:text-slate-400 text-justify">
                    {cvData.personal.summary}
                </p>

                <div className="flex flex-wrap gap-4">
                    <ScrollLink
                        to="projects"
                        smooth={true}
                        className="group relative px-8 py-4 bg-slate-900 dark:bg-white text-white dark:text-slate-900 rounded-full font-bold cursor-pointer overflow-hidden transition-all hover:scale-105 hover:shadow-xl hover:shadow-primary/20"
                    >
                        <span className="relative z-10">View Projects</span>
                        <div className="absolute inset-0 bg-gradient-to-r from-primary to-secondary opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
                    </ScrollLink>

                    <ScrollLink
                        to="contact"
                        smooth={true}
                        className="px-8 py-4 rounded-full font-bold cursor-pointer border-2 border-slate-200 dark:border-slate-700 hover:border-primary dark:hover:border-primary hover:text-primary transition-all hover:bg-slate-50 dark:hover:bg-slate-800"
                    >
                        Contact Me
                    </ScrollLink>
                </div>
            </motion.div>
        </section>
    );
};

export default Hero;
