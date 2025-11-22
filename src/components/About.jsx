import React from 'react';
import { motion } from 'framer-motion';
import { cvData } from '../cvData';
import * as FaIcons from 'react-icons/fa';
import * as SiIcons from 'react-icons/si';

const Section = ({ id, title, children, className = "" }) => (
    <section id={id} className={`py-20 px-6 md:px-12 lg:px-24 ${className}`}>
        <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true, margin: "-100px" }}
        >
            {title && (
                <div className="mb-16">
                    <h2 className="text-4xl md:text-5xl font-bold text-slate-900 dark:text-white mb-4">
                        {title}
                    </h2>
                    <div className="h-1 w-20 bg-gradient-to-r from-primary to-secondary rounded-full"></div>
                </div>
            )}
            {children}
        </motion.div>
    </section>
);

const About = () => {
    return (
        <Section id="about" title="About Me" className="bg-white dark:bg-slate-900/50">
            <div className="grid md:grid-cols-2 gap-16 items-center">
                <div className="space-y-6 text-lg text-slate-600 dark:text-slate-300 leading-relaxed">
                    <p className="text-justify">
                        I am an Assistant Professor and Ph.D. Scholar at <strong className="text-slate-900 dark:text-white">Lovely Professional University</strong>, where I blend academic excellence with practical innovation. My work stands at the intersection of advanced research and industry-grade software engineering.
                    </p>
                    <p className="text-justify">
                        As a passionate <span className="text-primary font-medium">Full Stack Developer</span>, I specialize in architecting scalable web solutions and integrating <span className="text-secondary font-medium">Machine Learning models</span>. I am equally committed to education, bridging the gap between theory and practice by teaching core subjects like Data Structures and Algorithms.
                    </p>

                    <div className="pt-8">
                        <h3 className="text-xl font-bold mb-6 text-slate-900 dark:text-white flex items-center gap-2">
                            <span className="w-2 h-8 bg-primary rounded-full"></span>
                            Education
                        </h3>
                        <div className="space-y-8 border-l-2 border-slate-200 dark:border-slate-700 ml-3 pl-8 relative">
                            {cvData.education.map((edu, index) => (
                                <div key={index} className="relative">
                                    <div className="absolute -left-[41px] top-1 w-5 h-5 rounded-full border-4 border-white dark:border-slate-900 bg-primary"></div>
                                    <h4 className="font-bold text-lg text-slate-900 dark:text-white">{edu.degree}</h4>
                                    <p className="text-primary font-medium">{edu.school}</p>
                                    <p className="text-sm text-slate-500 mt-1">{edu.date}</p>
                                </div>
                            ))}
                        </div>
                    </div>
                </div>

                <div className="bg-slate-50 dark:bg-darkCard p-8 rounded-3xl border border-slate-100 dark:border-slate-700 shadow-xl">
                    <h3 className="text-2xl font-bold mb-8 text-slate-900 dark:text-white text-center">Technical Arsenal</h3>

                    <div className="space-y-8">
                        {[
                            { category: "Frontend", skills: cvData.skills.frontend, color: "bg-blue-500" },
                            { category: "Backend", skills: cvData.skills.backend, color: "bg-green-500" },
                            { category: "Machine Learning", skills: cvData.skills.ml, color: "bg-purple-500" },
                            { category: "Languages", skills: cvData.skills.languages, color: "bg-yellow-500" }
                        ].map((group, idx) => (
                            <div key={idx}>
                                <h4 className="text-sm font-bold text-slate-400 uppercase tracking-wider mb-4">{group.category}</h4>
                                <div className="grid grid-cols-2 sm:grid-cols-3 gap-3">
                                    {group.skills.map(skill => (
                                        <motion.div
                                            key={skill}
                                            whileHover={{ scale: 1.05, y: -2 }}
                                            className="flex items-center gap-2 p-3 bg-white dark:bg-slate-800 rounded-xl border border-slate-200 dark:border-slate-700 shadow-sm hover:shadow-md hover:border-primary/30 transition-all cursor-default group"
                                        >
                                            <span className={`text-lg ${group.category === "Frontend" ? "text-blue-500" :
                                                    group.category === "Backend" ? "text-green-500" :
                                                        group.category === "Machine Learning" ? "text-purple-500" :
                                                            "text-yellow-500"
                                                }`}>
                                                <SkillIcon name={skill} />
                                            </span>
                                            <span className="text-sm font-medium text-slate-700 dark:text-slate-300 group-hover:text-primary transition-colors">
                                                {skill}
                                            </span>
                                        </motion.div>
                                    ))}
                                </div>
                            </div>
                        ))}
                    </div>
                </div>
            </div>
        </Section>
    );
};

// Helper component to render icons based on skill name
const SkillIcon = ({ name }) => {
    const iconMap = {
        "Python": FaIcons.FaPython,
        "JavaScript (ES6+)": SiIcons.SiJavascript,
        "TypeScript": SiIcons.SiTypescript,
        "C": SiIcons.SiC,
        "C++": SiIcons.SiCplusplus,
        "Java": FaIcons.FaJava,
        "React.js": FaIcons.FaReact,
        "HTML5/CSS3": FaIcons.FaHtml5,
        "Tailwind CSS": SiIcons.SiTailwindcss,
        "Bootstrap": FaIcons.FaBootstrap,
        "Material UI": SiIcons.SiMui,
        "Node.js": FaIcons.FaNodeJs,
        "Express.js": SiIcons.SiExpress,
        "Django": SiIcons.SiDjango,
        "REST APIs": FaIcons.FaServer,
        "JWT/OAuth": SiIcons.SiJsonwebtokens,
        "MongoDB": SiIcons.SiMongodb,
        "MySQL": SiIcons.SiMysql,
        "PostgreSQL": SiIcons.SiPostgresql,
        "Firebase": SiIcons.SiFirebase,
        "NumPy": SiIcons.SiNumpy,
        "Pandas": SiIcons.SiPandas,
        "Scikit-Learn": SiIcons.SiScikitlearn,
        "YOLO/Deep Learning": FaIcons.FaBrain,
        "Jupyter": SiIcons.SiJupyter,
        "Git/GitHub": FaIcons.FaGithub,
        "Docker": FaIcons.FaDocker,
        "Postman": SiIcons.SiPostman,
        "Linux": FaIcons.FaLinux,
        "VS Code": SiIcons.SiVisualstudiocode
    };

    const IconComponent = iconMap[name];
    return IconComponent ? <IconComponent /> : <span className="text-lg font-bold">⚡</span>;
};

export default About;
