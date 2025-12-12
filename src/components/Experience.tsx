"use client";

import { education, experience } from "@/lib/data";
import { motion } from "framer-motion";
import { Briefcase, GraduationCap } from "lucide-react";

export default function Experience() {
    return (
        <section id="experience" className="py-20 bg-black/10">
            <div className="container mx-auto px-6 md:px-12">
                <div className="grid md:grid-cols-2 gap-12">

                    {/* Experience Column */}
                    <div>
                        <motion.h2
                            className="text-3xl font-bold font-outfit mb-8 flex items-center gap-2"
                            initial={{ opacity: 0, x: -20 }}
                            whileInView={{ opacity: 1, x: 0 }}
                            viewport={{ once: true }}
                        >
                            <Briefcase className="text-primary" /> Experience
                        </motion.h2>

                        <div className="space-y-8">
                            {experience.map((exp, index) => (
                                <motion.div
                                    key={index}
                                    className="bg-white/5 border border-white/5 p-6 rounded-2xl relative pl-8 border-l-4 border-l-primary/50"
                                    initial={{ opacity: 0, y: 20 }}
                                    whileInView={{ opacity: 1, y: 0 }}
                                    viewport={{ once: true }}
                                    transition={{ delay: index * 0.1 }}
                                >
                                    <h3 className="text-xl font-bold text-white">{exp.role}</h3>
                                    <p className="text-primary text-sm font-medium mb-2">{exp.company} | {exp.period}</p>
                                    <p className="text-gray-400 text-sm mb-4 leading-relaxed">{exp.description}</p>
                                    <ul className="list-disc list-inside space-y-1 text-gray-400 text-sm marker:text-primary">
                                        {exp.highlights.map((highlight, i) => (
                                            <li key={i}>{highlight}</li>
                                        ))}
                                    </ul>
                                </motion.div>
                            ))}
                        </div>
                    </div>

                    {/* Education Column */}
                    <div>
                        <motion.h2
                            className="text-3xl font-bold font-outfit mb-8 flex items-center gap-2"
                            initial={{ opacity: 0, x: 20 }}
                            whileInView={{ opacity: 1, x: 0 }}
                            viewport={{ once: true }}
                        >
                            <GraduationCap className="text-primary" /> Education
                        </motion.h2>

                        <div className="space-y-8">
                            {education.map((edu, index) => (
                                <motion.div
                                    key={index}
                                    className="bg-white/5 border border-white/5 p-6 rounded-2xl relative pl-8 border-l-4 border-l-secondary/50"
                                    initial={{ opacity: 0, y: 20 }}
                                    whileInView={{ opacity: 1, y: 0 }}
                                    viewport={{ once: true }}
                                    transition={{ delay: index * 0.1 }}
                                >
                                    <h3 className="text-xl font-bold text-white">{edu.degree}</h3>
                                    <p className="text-secondary text-sm font-medium mb-1">{edu.institution}</p>
                                    <p className="text-gray-500 text-sm">{edu.period}</p>
                                </motion.div>
                            ))}
                        </div>
                    </div>

                </div>
            </div>
        </section>
    );
}
