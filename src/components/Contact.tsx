"use client";

import { personalInfo } from "@/lib/data";
import { motion } from "framer-motion";
import { Mail } from "lucide-react";

export default function Contact() {
    return (
        <footer id="contact" className="py-20 relative overflow-hidden bg-black/20 border-t border-white/5">
            <div className="container mx-auto px-6 text-center">
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                >
                    <h2 className="text-4xl md:text-5xl font-bold font-outfit mb-6">Let's Work Together</h2>
                    <p className="text-gray-400 max-w-xl mx-auto mb-10 text-lg">
                        I'm currently open to new opportunities. Whether you have a question or just want to say hi, I'll try my best to get back to you!
                    </p>

                    <a
                        href={`mailto:${personalInfo.email}`}
                        className="inline-flex items-center gap-2 px-8 py-4 bg-primary text-white rounded-full font-bold text-lg hover:bg-primary/90 transition-transform hover:scale-105 shadow-xl shadow-primary/20 mb-12"
                    >
                        <Mail size={22} />
                        Say Hello
                    </a>

                    <div className="flex justify-center gap-8 mb-8">
                        {personalInfo.socials.map((social) => (
                            <a
                                key={social.name}
                                href={social.url}
                                target="_blank"
                                className="text-gray-400 hover:text-white transition-colors flex flex-col items-center gap-1 group"
                            >
                                <div className="p-3 bg-white/5 rounded-full group-hover:bg-white/10 transition-colors">
                                    <social.icon size={20} />
                                </div>
                                <span className="text-xs opacity-0 group-hover:opacity-100 transition-opacity">{social.name}</span>
                            </a>
                        ))}
                    </div>

                    <div className="text-sm text-gray-500 pt-8 border-t border-white/5">
                        <p>© {new Date().getFullYear()} {personalInfo.name}. All rights reserved.</p>
                        <p className="mt-2 text-xs">Built with Next.js, Tailwind CSS & Framer Motion</p>
                    </div>
                </motion.div>
            </div>
        </footer>
    );
}
