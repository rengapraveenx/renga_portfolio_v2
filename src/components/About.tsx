"use client";

import { personalInfo } from "@/lib/data";
import { motion } from "framer-motion";

export default function About() {
    return (
        <section id="about" className="py-20 bg-black/10">
            <div className="container mx-auto px-6 md:px-12">
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.5 }}
                    className="max-w-4xl mx-auto"
                >
                    <h2 className="text-3xl md:text-4xl font-bold font-outfit mb-8 text-center">About Me</h2>

                    <div className="flex flex-col md:flex-row items-center gap-12">
                        {/* Profile Image */}
                        <motion.div
                            className="relative w-48 h-48 md:w-64 md:h-64 flex-shrink-0"
                            initial={{ opacity: 0, scale: 0.5 }}
                            whileInView={{ opacity: 1, scale: 1 }}
                            viewport={{ once: true }}
                        >
                            <div className="absolute inset-0 bg-gradient-to-tr from-primary to-secondary rounded-full blur-2xl opacity-50" />
                            <img
                                src="/profile.jpeg"
                                alt={personalInfo.name}
                                className="w-full h-full object-cover rounded-full border-4 border-white/10 relative z-10"
                            />
                        </motion.div>

                        <div className="bg-white/5 border border-white/5 rounded-2xl p-8 backdrop-blur-sm flex-1">
                            <p className="text-lg text-gray-300 leading-relaxed mb-6">
                                Hi, I'm {personalInfo.name}, a {personalInfo.title} based in India.
                            </p>
                            <p className="text-lg text-gray-300 leading-relaxed mb-6">
                                I specialize in building high-quality mobile applications using Flutter. With a strong foundation in both Android and cross-platform development, I focus on creating intuitive, performant, and beautiful user experiences.
                            </p>
                            <p className="text-lg text-gray-300 leading-relaxed">
                                My journey in tech is driven by a desire to solve problems and make a meaningful impact through code. When I'm not coding, I'm usually exploring new tech stacks, contributing to open source, or sharing knowledge with the community.
                            </p>
                        </div>
                    </div>
                </motion.div>
            </div>
        </section>
    );
}
