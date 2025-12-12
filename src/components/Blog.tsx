"use client";

import { blogs } from "@/lib/data";
import { motion } from "framer-motion";
import { ArrowUpRight } from "lucide-react";

export default function Blog() {
    return (
        <section id="blog" className="py-20 bg-black/10">
            <div className="container mx-auto px-6 md:px-12">
                <motion.h2
                    className="text-3xl md:text-4xl font-bold font-outfit mb-12 text-center"
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                >
                    Technical Writing
                </motion.h2>

                <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
                    {blogs.map((blog, index) => (
                        <motion.a
                            href={blog.link}
                            target="_blank"
                            key={index}
                            className="block bg-white/5 border border-white/5 rounded-2xl overflow-hidden hover:border-primary/50 transition-all group relative"
                            initial={{ opacity: 0, y: 20 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            transition={{ delay: index * 0.1 }}
                        >
                            {/* Visual Header / Placeholder "Image" */}
                            <div className="h-40 bg-gradient-to-br from-gray-800 to-gray-900 flex items-center justify-center relative overflow-hidden group-hover:scale-105 transition-transform duration-500">
                                <div className="absolute inset-0 bg-grid-white/[0.05]" />
                                <div className="text-6xl text-white/5 font-bold select-none">
                                    {index + 1 < 10 ? `0${index + 1}` : index + 1}
                                </div>
                                <div className="absolute top-4 right-4 p-2 bg-black/50 backdrop-blur-md rounded-full text-white/70 group-hover:text-primary transition-colors">
                                    <ArrowUpRight size={20} />
                                </div>
                            </div>

                            <div className="p-6">
                                <h3 className="text-xl font-bold font-outfit leading-tight mb-3 group-hover:text-primary transition-colors">
                                    {blog.title}
                                </h3>
                                <span className="text-sm text-gray-400">{blog.date}</span>
                            </div>
                        </motion.a>
                    ))}
                </div>
            </div>
        </section>
    );
}
