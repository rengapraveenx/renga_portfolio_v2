"use client";

import { skills } from "@/lib/data";
import { motion } from "framer-motion";

const fadeInAnimationVariants = {
    initial: { opacity: 0, y: 20 },
    animate: (index: number) => ({
        opacity: 1,
        y: 0,
        transition: {
            delay: 0.05 * index,
        },
    }),
};

export default function Skills() {
    return (
        <section id="skills" className="py-20 relative">
            <div className="container mx-auto px-6 md:px-12">
                <motion.h2
                    className="text-3xl md:text-4xl font-bold font-outfit mb-12 text-center"
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                >
                    My Skills
                </motion.h2>

                <ul className="flex flex-wrap justify-center gap-4 text-lg text-gray-800">
                    {skills.map((skill, index) => (
                        <motion.li
                            key={index}
                            className="bg-white/5 border border-white/10 rounded-xl px-5 py-3 text-gray-200 cursor-default hover:bg-white/10 hover:border-primary/50 transition-colors"
                            variants={fadeInAnimationVariants}
                            initial="initial"
                            whileInView="animate"
                            viewport={{ once: true }}
                            custom={index}
                        >
                            {skill}
                        </motion.li>
                    ))}
                </ul>
            </div>
        </section>
    );
}
