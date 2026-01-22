"use client";

import React from "react";
import { motion } from "framer-motion";
import { CheckCircle, XCircle, AlertCircle } from "lucide-react";

interface FeedbackScore {
    category: string;
    score: number; // 0-100
    feedback: string;
}

const mockScores: FeedbackScore[] = [
    { category: "Clarity", score: 85, feedback: "Excellent pronunciation and pacing." },
    { category: "Structure", score: 70, feedback: "Good intro, but conclusion was abrupt." },
    { category: "Vocabulary", score: 90, feedback: "Strong use of professional terminology." },
];

export function FeedbackView({ onRestart }: { onRestart: () => void }) {
    return (
        <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            className="w-full max-w-2xl bg-card border border-white/10 rounded-3xl p-8 shadow-2xl backdrop-blur-xl"
        >
            <div className="text-center mb-8">
                <h2 className="text-3xl font-heading font-bold mb-2">Session Analysis</h2>
                <p className="text-muted-foreground">Here is how you performed in this session.</p>
            </div>

            <div className="grid gap-4 mb-8">
                {mockScores.map((item, index) => (
                    <motion.div
                        key={item.category}
                        initial={{ opacity: 0, x: -20 }}
                        animate={{ opacity: 1, x: 0 }}
                        transition={{ delay: index * 0.1 }}
                        className="bg-white/5 rounded-xl p-4 flex items-center justify-between border border-white/5"
                    >
                        <div>
                            <h3 className="font-bold text-lg">{item.category}</h3>
                            <p className="text-sm text-muted-foreground">{item.feedback}</p>
                        </div>
                        <div className="flex items-center gap-2">
                            <div className="relative h-12 w-12 flex items-center justify-center">
                                <span className={`font-mono font-bold ${item.score >= 80 ? 'text-green-400' : item.score >= 60 ? 'text-yellow-400' : 'text-red-400'}`}>
                                    {item.score}
                                </span>
                                <svg className="absolute inset-0 h-full w-full -rotate-90">
                                    <circle cx="24" cy="24" r="20" stroke="currentColor" strokeWidth="4" className="text-white/10 fill-none" />
                                    <circle
                                        cx="24" cy="24" r="20"
                                        stroke="currentColor"
                                        strokeWidth="4"
                                        className={`${item.score >= 80 ? 'text-green-500' : item.score >= 60 ? 'text-yellow-500' : 'text-red-500'} fill-none`}
                                        strokeDasharray={126}
                                        strokeDashoffset={126 - (126 * item.score) / 100}
                                        strokeLinecap="round"
                                    />
                                </svg>
                            </div>
                        </div>
                    </motion.div>
                ))}
            </div>

            <div className="flex justify-center">
                <button
                    onClick={onRestart}
                    className="px-8 py-3 bg-primary text-white font-bold rounded-full hover:bg-primary/90 transition-colors shadow-lg shadow-primary/25 cursor-pointer"
                >
                    Start New Session
                </button>
            </div>
        </motion.div>
    );
}
