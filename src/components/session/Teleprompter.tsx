"use client";

import React from "react";
import { motion, AnimatePresence } from "framer-motion";

interface TeleprompterProps {
    script: string;
    className?: string;
    isGenerating?: boolean;
}

export function Teleprompter({ script, className, isGenerating }: TeleprompterProps) {
    return (
        <div className={`relative w-full h-full bg-black/40 backdrop-blur-md rounded-3xl border border-white/10 overflow-hidden ${className}`}>
            {/* Header / Status */}
            <div className="absolute top-0 left-0 right-0 h-12 bg-white/5 border-b border-white/10 flex items-center px-6 z-10">
                <span className="text-xs font-mono uppercase tracking-widest text-muted-foreground mr-auto">
                    {isGenerating ? "Generating Script..." : "Suggested Answer"}
                </span>
                <div className="flex gap-1.5">
                    <div className="w-2 h-2 rounded-full bg-red-400"></div>
                    <div className="w-2 h-2 rounded-full bg-yellow-400"></div>
                    <div className="w-2 h-2 rounded-full bg-green-400"></div>
                </div>
            </div>

            {/* Script Content */}
            <div className="absolute inset-0 top-12 p-8 overflow-y-auto no-scrollbar">
                <AnimatePresence mode="wait">
                    {isGenerating ? (
                        <motion.div
                            key="loading"
                            initial={{ opacity: 0 }}
                            animate={{ opacity: 1 }}
                            exit={{ opacity: 0 }}
                            className="space-y-3"
                        >
                            <div className="h-4 w-3/4 bg-white/10 rounded animate-pulse" />
                            <div className="h-4 w-full bg-white/10 rounded animate-pulse delay-75" />
                            <div className="h-4 w-5/6 bg-white/10 rounded animate-pulse delay-150" />
                        </motion.div>
                    ) : (
                        <motion.div
                            key="content"
                            initial={{ opacity: 0, y: 10 }}
                            animate={{ opacity: 1, y: 0 }}
                        >
                            <p className="font-heading text-3xl md:text-4xl font-semibold leading-relaxed text-foreground/90 whitespace-pre-wrap">
                                {script}
                            </p>
                        </motion.div>
                    )}
                </AnimatePresence>
            </div>

            {/* Bottom Fade Gradient (for scrolling cue) */}
            <div className="absolute bottom-0 left-0 right-0 h-24 bg-gradient-to-t from-background to-transparent pointer-events-none" />
        </div>
    );
}
