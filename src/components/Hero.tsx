
"use client";

import { personalInfo } from "@/lib/data";
import { motion } from "framer-motion";
import { ArrowRight, Download } from "lucide-react";
import Link from "next/link";
import InteractiveDash from "./InteractiveDash";

export default function Hero() {
    return (
        <section className="min-h-screen flex items-center justify-center pt-20 relative overflow-hidden">
            {/* Background Elements */}
            <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[500px] h-[500px] bg-primary/20 blur-[120px] rounded-full -z-10" />

            <div className="container mx-auto px-6 text-center z-10">
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.5 }}
                >
                    <span className="inline-block py-1 px-3 rounded-full bg-white/5 border border-white/10 text-sm font-medium text-primary mb-6">
                        👋 Hello, I'm {personalInfo.name}
                    </span>
                </motion.div>

                <motion.h1
                    className="text-5xl md:text-7xl font-bold font-outfit tracking-tight mb-6 leading-tight"
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.5, delay: 0.1 }}
                >
                    {personalInfo.tagline.split(" ").map((word, i) => (
                        word === "Flutter" || word === "mobile" ? <span key={i} className="text-primary">{word} </span> : <span key={i}>{word} </span>
                    ))}
                </motion.h1>

                <motion.p
                    className="text-lg md:text-xl text-gray-400 max-w-2xl mx-auto mb-10 leading-relaxed"
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.5, delay: 0.2 }}
                >
                    {personalInfo.description}
                </motion.p>

                <motion.div
                    className="flex flex-col sm:flex-row items-center justify-center gap-4"
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.5, delay: 0.3 }}
                >
                    <div className="relative group">
                        <a
                            href="/resume.pdf"
                            target="_blank"
                            download
                            className="relative px-8 py-3.5 rounded-full bg-primary text-white font-semibold flex items-center gap-2 hover:bg-primary/90 transition-all hover:scale-105 shadow-lg shadow-primary/25 overflow-hidden group"
                        >
                            <Download size={20} className="group-hover:translate-y-1 transition-transform" />
                            <span>Download Resume</span>
                            <div className="absolute inset-0 bg-white/20 translate-y-full group-hover:translate-y-0 transition-transform duration-300" />
                        </a>
                    </div>

                    <Link
                        href="#contact"
                        className="px-8 py-3.5 rounded-full bg-white/5 border border-white/10 text-white font-semibold flex items-center gap-2 hover:bg-white/10 transition-all hover:scale-105"
                    >
                        Contact Me
                        <ArrowRight size={20} />
                    </Link>
                </motion.div>

                <motion.div
                    className="mt-12 flex items-center justify-center gap-6"
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    transition={{ duration: 0.5, delay: 0.5 }}
                >
                    {personalInfo.socials.map((social) => (
                        <motion.a
                            key={social.name}
                            href={social.url}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="p-3 rounded-full bg-white/5 border border-white/5 relative overflow-hidden group"
                            whileHover={{ scale: 1.2, rotate: 5 }}
                            whileTap={{ scale: 0.9 }}
                            aria-label={social.name}
                        >
                            <div className="absolute inset-0 bg-primary/20 scale-0 group-hover:scale-100 transition-transform rounded-full" />
                            <social.icon size={22} className="relative z-10 group-hover:text-primary transition-colors" />
                        </motion.a>
                    ))}
                </motion.div>

                <motion.div
                    className="mt-20 relative w-full max-w-5xl mx-auto flex flex-col md:flex-row items-center justify-center gap-12"
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    transition={{ duration: 0.8, delay: 0.6 }}
                >
                    {/* Interactive Dash Animation */}
                    <InteractiveDash />

                    {/* Phone with Apps */}
                    <motion.div
                        className="relative w-64 md:w-80"
                        initial={{ y: 50, opacity: 0 }}
                        animate={{ y: 0, opacity: 1 }}
                        transition={{ duration: 0.8, delay: 0.8 }}
                    >
                        <div className="absolute inset-0 bg-primary/20 blur-3xl rounded-full -z-10" />
                        <img src="/phone_mockup.png" alt="Apps Showcase" className="w-full h-auto drop-shadow-2xl transform rotate-[-5deg] hover:rotate-0 transition-transform duration-500" />
                    </motion.div>
                </motion.div>
            </div>
        </section>
    );
}

