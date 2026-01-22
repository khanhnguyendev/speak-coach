"use client";

import React, { useState } from "react";
import { MicButton, type MicState } from "@/components/ui/MicButton";
import Link from "next/link";
import { ChevronLeft, Flag, Zap } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";
import { FeedbackView } from "@/components/session/FeedbackView";
import { Teleprompter } from "@/components/session/Teleprompter";

type CopilotState = "idle" | "listening" | "generating" | "reading";

export default function InterviewSessionPage() {
    const [micState, setMicState] = useState<MicState>("idle");
    const [copilotState, setCopilotState] = useState<CopilotState>("idle");
    const [sessionState, setSessionState] = useState<"active" | "feedback">("active");

    const [interviewerQuestion, setInterviewerQuestion] = useState("");
    const [generatedScript, setGeneratedScript] = useState("");

    const sampleQuestion = "Tell me about a time you failed.";
    const sampleScript = "I once managed a project where I underestimated the timeline. We missed the deadline by two days. I took full responsibility, communicated proactively with the client, and implemented a better estimation process for future sprints. The client appreciated the transparency and we retained the account.";

    const handleMicClick = () => {
        if (copilotState === "idle" || copilotState === "reading") {
            // Start Listening to Interviewer
            setCopilotState("listening");
            setMicState("listening"); // Mic is "active/listening"
            setInterviewerQuestion("");
            setGeneratedScript("");

            // Simulate detecting question
            setTimeout(() => {
                setMicState("processing");
                setInterviewerQuestion(sampleQuestion);
            }, 3000);

            // Simulate Generating Script
            setTimeout(() => {
                setCopilotState("generating");
                setMicState("idle"); // Mic idle while generating
            }, 4500);

            // Simulate Script Ready
            setTimeout(() => {
                setCopilotState("reading");
                setGeneratedScript(sampleScript);
            }, 7000);

        } else {
            // Reset or Cancel
            setCopilotState("idle");
            setMicState("idle");
        }
    };

    const handleEndSession = () => {
        setSessionState("feedback");
    };

    return (
        <div className="min-h-screen bg-background flex flex-col relative overflow-hidden">
            {/* Background Ambience */}
            <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top,_var(--tw-gradient-stops))] from-indigo-900/20 via-background to-background pointer-events-none" />

            {/* Header */}
            <header className="relative z-10 p-6 flex items-center justify-between border-b border-white/5 bg-background/50 backdrop-blur-md">
                <Link href="/" className="flex items-center gap-2 text-muted-foreground hover:text-foreground transition-colors">
                    <ChevronLeft className="h-5 w-5" />
                    <span className="font-medium">Exit Copilot</span>
                </Link>
                <div className="flex items-center gap-4">
                    <div className="flex items-center gap-2 px-3 py-1 rounded-full bg-indigo-500/10 border border-indigo-500/20 text-indigo-400 text-xs font-mono font-bold tracking-wider uppercase">
                        <Zap className="h-3 w-3" />
                        Copilot Mode
                    </div>
                    {sessionState === "active" && (
                        <button
                            onClick={handleEndSession}
                            className="flex items-center gap-2 px-3 py-1.5 rounded-lg bg-red-500/10 hover:bg-red-500/20 text-red-400 text-xs font-medium transition-colors border border-red-500/10"
                        >
                            <Flag className="h-3 w-3" />
                            End Session
                        </button>
                    )}
                </div>
            </header>

            {/* Main Interaction Area */}
            <main className="flex-1 flex flex-col items-center justify-start relative p-8 gap-8">

                <AnimatePresence mode="wait">
                    {sessionState === "active" ? (
                        <motion.div
                            key="active-session"
                            initial={{ opacity: 0 }}
                            animate={{ opacity: 1 }}
                            exit={{ opacity: 0, scale: 0.95 }}
                            className="flex flex-col items-center w-full max-w-5xl h-full"
                        >
                            {/* Top Section: Interviewer Status / Question */}
                            <div className="w-full min-h-[120px] flex items-center justify-center mb-4">
                                <AnimatePresence mode="wait">
                                    {copilotState === "idle" && (
                                        <motion.p
                                            key="idle-text"
                                            initial={{ opacity: 0 }}
                                            animate={{ opacity: 1 }}
                                            exit={{ opacity: 0 }}
                                            className="text-muted-foreground text-lg text-center"
                                        >
                                            Ready to listen. Tap the mic when the interviewer speaks.
                                        </motion.p>
                                    )}
                                    {(copilotState === "listening" || (copilotState !== "idle" && interviewerQuestion)) && (
                                        <motion.div
                                            key="question-box"
                                            initial={{ opacity: 0, y: -20 }}
                                            animate={{ opacity: 1, y: 0 }}
                                            className="bg-white/5 border border-white/10 rounded-2xl p-6 max-w-2xl text-center backdrop-blur-sm"
                                        >
                                            <p className="text-xs uppercase tracking-widest text-muted-foreground mb-2 font-mono">
                                                {copilotState === "listening" && !interviewerQuestion ? "Listening..." : "Interviewer Asked"}
                                            </p>
                                            <h3 className="text-xl md:text-2xl font-medium text-foreground">
                                                {interviewerQuestion || <span className="animate-pulse">...</span>}
                                            </h3>
                                        </motion.div>
                                    )}
                                </AnimatePresence>
                            </div>

                            {/* Middle Section: Mic Trigger */}
                            <div className="relative z-20 mb-8">
                                <MicButton state={micState} onClick={handleMicClick} />
                            </div>

                            {/* Bottom Section: Teleprompter (Main Focus) */}
                            <div className="w-full flex-1 min-h-[300px] max-h-[500px] relative">
                                <AnimatePresence>
                                    {(copilotState === "generating" || copilotState === "reading") && (
                                        <motion.div
                                            initial={{ opacity: 0, y: 50, scale: 0.95 }}
                                            animate={{ opacity: 1, y: 0, scale: 1 }}
                                            exit={{ opacity: 0, y: 20 }}
                                            className="w-full h-full"
                                        >
                                            <Teleprompter
                                                script={generatedScript}
                                                isGenerating={copilotState === "generating"}
                                            />
                                        </motion.div>
                                    )}
                                </AnimatePresence>
                            </div>

                        </motion.div>
                    ) : (
                        <motion.div
                            key="feedback-view"
                            initial={{ opacity: 0, y: 20 }}
                            animate={{ opacity: 1, y: 0 }}
                            className="w-full flex justify-center mt-20"
                        >
                            <FeedbackView onRestart={() => setSessionState("active")} />
                        </motion.div>
                    )}
                </AnimatePresence>

            </main>
        </div>
    );
}
