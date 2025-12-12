"use client";

import { projects } from "@/lib/data";
import { motion } from "framer-motion";
import { ExternalLink } from "lucide-react";
import Image from "next/image";

export default function Projects() {
    return (
        <section id="projects" className="bg-black/5">
            {/* Header */}
            <div className="container mx-auto px-6 py-20 text-center">
                <motion.h2
                    className="text-4xl md:text-5xl font-bold font-outfit mb-6"
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                >
                    Featured Projects
                </motion.h2>
                <div className="w-20 h-1 bg-primary mx-auto rounded-full" />
            </div>

            {/* Full Screen Projects */}
            <div className="flex flex-col gap-0">
                {projects.map((project, index) => (
                    <ProjectItem key={index} project={project} index={index} />
                ))}
            </div>
        </section>
    );
}

function ProjectItem({ project, index }: { project: any, index: number }) {
    return (
        <div className="min-h-screen sticky top-0 flex items-center justify-center py-20 overflow-hidden bg-slate-900 border-t border-white/5 last:border-b">
            <div className="container mx-auto px-6 md:px-12 relative z-10">
                <div className={`flex flex-col md:flex-row items-center gap-12 lg:gap-20 ${index % 2 === 1 ? 'md:flex-row-reverse' : ''}`}>

                    {/* Image Side */}
                    <motion.div
                        className="flex-1 w-full"
                        initial={{ opacity: 0, x: index % 2 === 0 ? -50 : 50, scale: 0.9 }}
                        whileInView={{ opacity: 1, x: 0, scale: 1 }}
                        viewport={{ margin: "-20%" }}
                        transition={{ duration: 0.8, ease: "easeOut" }}
                    >
                        <div className="relative aspect-video rounded-3xl overflow-hidden shadow-2xl shadow-primary/10 border border-white/10 group">
                            <Image
                                src={project.image}
                                alt={project.title}
                                fill
                                className="object-cover transition-transform duration-700 group-hover:scale-105"
                            />
                            <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent opacity-60" />
                        </div>
                    </motion.div>

                    {/* Content Side */}
                    <motion.div
                        className="flex-1 w-full"
                        initial={{ opacity: 0, y: 50 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ margin: "-20%" }}
                        transition={{ duration: 0.8, delay: 0.2 }}
                    >
                        <h3 className="text-4xl md:text-5xl font-bold font-outfit mb-6 text-white leading-tight">
                            {project.title}
                        </h3>

                        <p className="text-lg md:text-xl text-gray-400 mb-8 leading-relaxed">
                            {project.description}
                        </p>

                        <div className="flex flex-wrap gap-3 mb-10">
                            {project.tags.map((tag: string) => (
                                <span key={tag} className="px-4 py-2 rounded-full bg-white/5 border border-white/10 text-sm font-medium text-primary-foreground">
                                    {tag}
                                </span>
                            ))}
                        </div>

                        <div className="flex items-center gap-6">
                            <a
                                href={project.link}
                                target="_blank"
                                className="px-8 py-4 rounded-full bg-primary text-white font-bold text-lg hover:bg-primary/90 transition-all hover:scale-105 flex items-center gap-2 shadow-lg shadow-primary/20"
                            >
                                <ExternalLink size={24} />
                                View Project
                            </a>
                            {/* Placeholder for GitHub link if it existed in data, relying on generic link for now */}
                        </div>
                    </motion.div>
                </div>
            </div>

            {/* Background Decoration */}
            <div className="absolute inset-0 bg-gradient-to-b from-transparent via-primary/5 to-transparent opacity-20 pointer-events-none" />
        </div>
    );
}
