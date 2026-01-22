"use client";

import React from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Mic, Square, Loader2 } from "lucide-react";
import { cn } from "@/lib/utils";

export type MicState = "idle" | "listening" | "processing" | "speaking";

interface MicButtonProps {
    state: MicState;
    onClick: () => void;
    className?: string;
}

export function MicButton({ state, onClick, className }: MicButtonProps) {
    return (
        <div className={cn("relative flex items-center justify-center", className)}>
            {/* Background Glow Ring */}
            <AnimatePresence>
                {state === "listening" && (
                    <motion.div
                        initial={{ opacity: 0, scale: 0.8 }}
                        animate={{ opacity: 1, scale: 1.5 }}
                        exit={{ opacity: 0, scale: 0.8 }}
                        transition={{ duration: 0.5, repeat: Infinity, repeatType: "reverse" }}
                        className="absolute inset-0 rounded-full bg-primary/20 blur-xl"
                    />
                )}
            </AnimatePresence>

            {/* Main Button */}
            <motion.button
                onClick={onClick}
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                animate={{
                    backgroundColor:
                        state === "listening"
                            ? "hsl(var(--primary))"
                            : state === "processing"
                                ? "hsl(var(--muted))"
                                : state === "speaking"
                                    ? "hsl(var(--card))" // Active speaking state
                                    : "hsl(var(--card))", // Idle
                    borderColor:
                        state === "listening"
                            ? "hsl(var(--primary))"
                            : "hsl(var(--border))",
                }}
                className={cn(
                    "relative z-10 flex h-24 w-24 items-center justify-center rounded-full border-2 transition-colors duration-300 shadow-xl backdrop-blur-sm cursor-pointer"
                )}
            >
                <AnimatePresence mode="wait">
                    {state === "idle" && (
                        <motion.div
                            key="idle"
                            initial={{ opacity: 0, scale: 0.5 }}
                            animate={{ opacity: 1, scale: 1 }}
                            exit={{ opacity: 0, scale: 0.5 }}
                        >
                            <Mic className="h-8 w-8 text-foreground" />
                        </motion.div>
                    )}

                    {state === "listening" && (
                        <motion.div
                            key="listening"
                            initial={{ opacity: 0, scale: 0.5 }}
                            animate={{ opacity: 1, scale: 1 }}
                            exit={{ opacity: 0, scale: 0.5 }}
                        >
                            <Square className="h-8 w-8 text-primary-foreground fill-current" />
                        </motion.div>
                    )}

                    {state === "processing" && (
                        <motion.div
                            key="processing"
                            initial={{ opacity: 0, scale: 0.5 }}
                            animate={{ opacity: 1, scale: 1 }}
                            exit={{ opacity: 0, scale: 0.5 }}
                        >
                            <Loader2 className="h-8 w-8 text-primary animate-spin" />
                        </motion.div>
                    )}

                    {state === "speaking" && (
                        <motion.div
                            key="speaking"
                            initial={{ opacity: 0, scale: 0.5 }}
                            animate={{ opacity: 1, scale: 1 }}
                            exit={{ opacity: 0, scale: 0.5 }}
                            className="flex items-center gap-1"
                        >
                            {/* Simple Audio Bars Animation */}
                            {[1, 2, 3].map((i) => (
                                <motion.div
                                    key={i}
                                    animate={{ height: [10, 24, 10] }}
                                    transition={{ duration: 0.5, repeat: Infinity, delay: i * 0.1 }}
                                    className="w-1 bg-primary rounded-full"
                                />
                            ))}
                        </motion.div>
                    )}
                </AnimatePresence>
            </motion.button>

            {/* Label/Status Text */}
            <div className="absolute top-full mt-4 text-center">
                <motion.p
                    key={state}
                    initial={{ opacity: 0, y: -5 }}
                    animate={{ opacity: 1, y: 0 }}
                    className="text-sm font-medium text-muted-foreground uppercase tracking-wider"
                >
                    {state === "idle" && "Tap to Speak"}
                    {state === "listening" && "Listening..."}
                    {state === "processing" && "Thinking..."}
                    {state === "speaking" && "Speaking..."}
                </motion.p>
            </div>
        </div>
    );
}
