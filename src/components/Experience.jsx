import React from 'react';
import { motion } from 'framer-motion';
import { cvData } from '../cvData';

const Experience = () => {
    return (
        <section id="experience" className="py-20 px-6 md:px-12 lg:px-24">
            <motion.div
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6 }}
                viewport={{ once: true }}
            >
                <div className="mb-16">
                    <h2 className="text-4xl md:text-5xl font-bold text-slate-900 dark:text-white mb-4">
                        Experience
                    </h2>
                    <div className="h-1 w-20 bg-gradient-to-r from-primary to-secondary rounded-full"></div>
                </div>

                <div className="space-y-12 relative before:absolute before:inset-0 before:ml-5 before:-translate-x-px md:before:mx-auto md:before:translate-x-0 before:h-full before:w-0.5 before:bg-gradient-to-b before:from-transparent before:via-slate-300 before:to-transparent">
                    {cvData.experience.map((job, index) => (
                        <div key={index} className="relative flex items-center justify-between md:justify-normal md:odd:flex-row-reverse group is-active">

                            <div className="flex items-center justify-center w-10 h-10 rounded-full border-4 border-white dark:border-slate-900 bg-slate-300 group-[.is-active]:bg-primary text-slate-500 group-[.is-active]:text-slate-100 shadow shrink-0 md:order-1 md:group-odd:-translate-x-1/2 md:group-even:translate-x-1/2">
                                <div className="w-3 h-3 bg-white rounded-full"></div>
                            </div>

                            <motion.div
                                whileHover={{ y: -5 }}
                                className="w-[calc(100%-4rem)] md:w-[calc(50%-2.5rem)] bg-white dark:bg-darkCard p-6 rounded-2xl shadow-lg border border-slate-100 dark:border-slate-700"
                            >
                                <div className="flex flex-col md:flex-row justify-between md:items-center mb-4 gap-2">
                                    <div>
                                        <h3 className="text-xl font-bold text-slate-900 dark:text-white">{job.role}</h3>
                                        <p className="text-primary font-medium">{job.company}</p>
                                    </div>
                                    <span className="text-xs font-bold bg-slate-100 dark:bg-slate-800 px-3 py-1 rounded-full text-slate-500 uppercase tracking-wide">
                                        {job.date}
                                    </span>
                                </div>
                                <ul className="space-y-2 text-slate-600 dark:text-slate-300 text-sm leading-relaxed">
                                    {job.details.map((detail, i) => (
                                        <li key={i} className="flex gap-2">
                                            <span className="text-primary mt-1.5">•</span>
                                            <span>{detail}</span>
                                        </li>
                                    ))}
                                </ul>
                            </motion.div>
                        </div>
                    ))}
                </div>
            </motion.div>
        </section>
    );
};

export default Experience;
