"use client";

import { motion, useMotionValue, useSpring, useTransform } from "framer-motion";
import { useEffect, useRef } from "react";

export default function InteractiveDash() {
    const ref = useRef<HTMLDivElement>(null);

    // Mouse position state
    const mouseX = useMotionValue(0);
    const mouseY = useMotionValue(0);

    // Smooth spring animation for the movement
    const springConfig = { damping: 30, stiffness: 200 };
    const springX = useSpring(mouseX, springConfig);
    const springY = useSpring(mouseY, springConfig);

    // Transform mouse position into rotation/translation values
    // Dash will lean/look towards the cursor
    const rotateX = useTransform(springY, [-0.5, 0.5], [15, -15]); // Look up/down
    const rotateY = useTransform(springX, [-0.5, 0.5], [-15, 15]); // Look left/right
    const x = useTransform(springX, [-0.5, 0.5], [-20, 20]); // Slight movement
    const y = useTransform(springY, [-0.5, 0.5], [-20, 20]);

    useEffect(() => {
        const handleMouseMove = (e: MouseEvent) => {
            // Normalize mouse position from -0.5 to 0.5 based on window size
            const normalizedX = (e.clientX / window.innerWidth) - 0.5;
            const normalizedY = (e.clientY / window.innerHeight) - 0.5;

            mouseX.set(normalizedX);
            mouseY.set(normalizedY);
        };

        window.addEventListener("mousemove", handleMouseMove);
        return () => window.removeEventListener("mousemove", handleMouseMove);
    }, [mouseX, mouseY]);

    return (
        <div ref={ref} className="relative w-48 h-48 md:w-64 md:h-64 perspective-1000">
            <motion.div
                style={{
                    rotateX,
                    rotateY,
                    x,
                    y,
                    transformStyle: "preserve-3d"
                }}
                className="w-full h-full relative"
            >
                {/* Shadow to ground it slightly */}
                <div className="absolute bottom-0 left-1/2 -translate-x-1/2 w-32 h-4 bg-black/20 blur-xl rounded-full" />

                <img
                    src="/dash.png"
                    alt="Interactive Flutter Dash"
                    className="w-full h-full object-contain drop-shadow-2xl"
                />

                {/* Reflection/Sheen effect */}
                <div className="absolute inset-0 bg-gradient-to-tr from-white/10 to-transparent opacity-0 hover:opacity-100 transition-opacity duration-500 rounded-full pointer-events-none" />
            </motion.div>
        </div>
    );
}
