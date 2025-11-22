import React from 'react';
import { Link as ScrollLink } from 'react-scroll';
import { Moon, Sun, Github, Linkedin, Mail } from 'lucide-react';
import { cvData } from '../cvData';

const Sidebar = ({ mobileMenuOpen, setMobileMenuOpen, darkMode, toggleTheme }) => {
    const navItems = ['Home', 'About', 'Experience', 'Projects', 'Publications', 'Contact'];

    return (
        <aside className={`
      fixed md:sticky top-0 h-screen w-72 bg-white/80 dark:bg-darkCard/80 backdrop-blur-xl border-r border-slate-200 dark:border-slate-700 z-40
      transform transition-transform duration-300 ease-in-out flex flex-col
      ${mobileMenuOpen ? 'translate-x-0' : '-translate-x-full md:translate-x-0'}
    `}>
            <div className="p-8 text-center">
                <div className="relative w-32 h-32 mx-auto mb-4 group">
                    <div className="absolute inset-0 bg-gradient-to-tr from-primary to-secondary rounded-full blur opacity-75 group-hover:opacity-100 transition duration-500"></div>
                    <div className="relative w-full h-full rounded-full overflow-hidden border-4 border-white dark:border-slate-800">
                        <img src={cvData.personal.photo} alt={cvData.personal.name} className="w-full h-full object-cover" />
                    </div>
                </div>
                <h1 className="text-2xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-primary to-secondary">
                    {cvData.personal.name}
                </h1>
                <p className="text-sm text-slate-500 dark:text-slate-400 mt-2 font-medium">{cvData.personal.role}</p>
            </div>

            <nav className="flex-1 px-6 overflow-y-auto custom-scrollbar">
                <ul className="space-y-2">
                    {navItems.map((item) => (
                        <li key={item}>
                            <ScrollLink
                                to={item.toLowerCase()}
                                smooth={true}
                                duration={500}
                                spy={true}
                                activeClass="text-white bg-gradient-to-r from-primary to-secondary shadow-lg shadow-primary/30"
                                className="block py-3 px-4 rounded-xl cursor-pointer text-slate-600 dark:text-slate-400 hover:bg-slate-100 dark:hover:bg-slate-800 transition-all duration-300 font-medium"
                                onClick={() => setMobileMenuOpen(false)}
                            >
                                {item}
                            </ScrollLink>
                        </li>
                    ))}
                </ul>
            </nav>

            <div className="p-6 border-t border-slate-200 dark:border-slate-700 bg-slate-50/50 dark:bg-slate-900/50">
                <button
                    onClick={toggleTheme}
                    className="hidden md:flex items-center justify-center gap-2 w-full p-3 rounded-xl bg-white dark:bg-slate-800 shadow-sm border border-slate-200 dark:border-slate-700 hover:border-primary/50 transition-colors mb-4 group"
                >
                    {darkMode ? <Sun size={18} className="text-yellow-500" /> : <Moon size={18} className="text-slate-600" />}
                    <span className="text-sm font-medium group-hover:text-primary transition-colors">{darkMode ? 'Light Mode' : 'Dark Mode'}</span>
                </button>

                <div className="flex justify-center gap-4">
                    <a href={cvData.personal.linkedin} target="_blank" rel="noreferrer" className="p-2 rounded-full bg-slate-100 dark:bg-slate-800 text-slate-500 hover:text-white hover:bg-[#0077b5] transition-all duration-300">
                        <Linkedin size={20} />
                    </a>
                    <a href={`mailto:${cvData.personal.email}`} className="p-2 rounded-full bg-slate-100 dark:bg-slate-800 text-slate-500 hover:text-white hover:bg-red-500 transition-all duration-300">
                        <Mail size={20} />
                    </a>
                </div>
            </div>
        </aside>
    );
};

export default Sidebar;
