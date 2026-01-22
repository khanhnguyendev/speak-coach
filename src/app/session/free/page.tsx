"use client";

import React, { useState } from "react";
import { MicButton, type MicState } from "@/components/ui/MicButton";
import Link from "next/link";
import { ChevronLeft } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";

export default function FreeSessionPage() {
    const [micState, setMicState] = useState<MicState>("idle");
    const [transcript, setTranscript] = useState("");
    const [displayedTranscript, setDisplayedTranscript] = useState("");

    const fullResponse = "That was a great point about teamwork. Can you elaborate on a specific conflict you resolved?";

    const handleMicClick = () => {
        // Simple state machine for demo
        if (micState === "idle") {
            setMicState("listening");
            setTranscript("");
            setDisplayedTranscript("");

            setTimeout(() => setMicState("processing"), 2000);

            setTimeout(() => {
                setMicState("speaking");
                setTranscript(fullResponse);
            }, 4000);

            setTimeout(() => setMicState("idle"), 9000);
        } else {
            // Allow cancelling/stopping
            setMicState("idle");
        }
    };

    // Typewriter effect
    React.useEffect(() => {
        if (micState === "speaking" && transcript) {
            let currentIndex = 0;
            const intervalId = setInterval(() => {
                if (currentIndex <= transcript.length) {
                    setDisplayedTranscript(transcript.slice(0, currentIndex));
                    currentIndex++;
                } else {
                    clearInterval(intervalId);
                }
            }, 50); // Speed of typing
            return () => clearInterval(intervalId);
        }
    }, [micState, transcript]);

    return (
        <div className="min-h-screen bg-background flex flex-col relative overflow-hidden">
            {/* Background Ambience */}
            <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,_var(--tw-gradient-stops))] from-primary/5 via-background to-background pointer-events-none" />

            {/* Header */}
            <header className="relative z-10 p-6 flex items-center justify-between border-b border-white/5 bg-background/50 backdrop-blur-md">
                <Link href="/" className="flex items-center gap-2 text-muted-foreground hover:text-foreground transition-colors">
                    <ChevronLeft className="h-5 w-5" />
                    <span className="font-medium">Exit Session</span>
                </Link>
                <div className="flex items-center gap-4">
                    {/* Badge removed */}
                </div>
            </header>

            {/* Main Interaction Area */}
            <main className="flex-1 flex flex-col items-center justify-center relative p-8">

                {/* Chat History / Feedback Placeholder */}
                {/* Fades in when activity starts */}
                <div className="h-48 w-full max-w-3xl flex items-center justify-center mb-12">
                    <AnimatePresence mode="wait">
                        {micState === "speaking" && (
                            <motion.div
                                key="transcript"
                                initial={{ opacity: 0, y: 10 }}
                                animate={{ opacity: 1, y: 0 }}
                                exit={{ opacity: 0, y: -10 }}
                                className="text-center"
                            >
                                <p className="font-heading text-2xl md:text-3xl font-medium leading-relaxed text-foreground drop-shadow-lg">
                                    {displayedTranscript}
                                    <span className="animate-pulse text-primary ml-1">|</span>
                                </p>
                            </motion.div>
                        )}
                    </AnimatePresence>
                </div>


                {/* The Core */}
                <div className="relative z-20">
                    <MicButton state={micState} onClick={handleMicClick} />
                </div>

                <p className="mt-12 text-muted-foreground text-sm max-w-md text-center">
                    Tap the microphone to start speaking. The AI will listen and respond naturally.
                </p>

            </main>
        </div>
    );
}
