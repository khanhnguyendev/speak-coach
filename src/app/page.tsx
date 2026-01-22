import Link from "next/link";
import { Mic, Briefcase } from "lucide-react";

export default function Home() {
  return (
    <main className="min-h-screen flex flex-col items-center justify-center p-8 bg-[radial-gradient(ellipse_at_top,_var(--tw-gradient-stops))] from-indigo-900/20 via-background to-background">
      <div className="z-10 w-full max-w-5xl items-center justify-between font-mono text-sm lg:flex absolute top-8 left-8 right-8">
        <div className="flex items-center gap-2">
          <div className="h-8 w-8 rounded-full bg-primary flex items-center justify-center">
            <Mic className="h-4 w-4 text-white" />
          </div>
          <span className="font-heading font-bold text-xl tracking-tight">SpeakCoach</span>
        </div>
      </div>

      <div className="text-center mb-16 space-y-4">
        <h1 className="font-heading text-5xl md:text-7xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-white to-white/60">
          Master Your Voice
        </h1>
        <p className="font-body text-xl text-muted-foreground max-w-2xl mx-auto">
          AI-powered coaching for interviews, speeches, and daily communication.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6 w-full max-w-4xl">
        {/* Open Practice Card */}
        <Link href="/session/free" className="group relative overflow-hidden rounded-3xl border border-white/10 bg-white/5 p-8 transition-all hover:bg-white/10 hover:scale-[1.02] hover:shadow-2xl hover:shadow-primary/20">
          <div className="absolute inset-0 bg-gradient-to-br from-primary/20 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity" />
          <div className="relative z-10 space-y-4">
            <div className="h-12 w-12 rounded-2xl bg-primary/20 flex items-center justify-center text-primary group-hover:bg-primary group-hover:text-white transition-colors">
              <Mic className="h-6 w-6" />
            </div>
            <h2 className="text-2xl font-bold font-heading">Open Practice</h2>
            <p className="text-muted-foreground">
              Practice freely with an AI coach. No scripts, just conversation. Great for warming up.
            </p>
          </div>
        </Link>

        {/* Interview Mode Card */}
        <Link href="/session/interview" className="group relative overflow-hidden rounded-3xl border border-white/10 bg-white/5 p-8 transition-all hover:bg-white/10 hover:scale-[1.02]">
          <div className="absolute inset-0 bg-gradient-to-br from-blue-500/20 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity" />
          <div className="relative z-10 space-y-4">
            <div className="h-12 w-12 rounded-2xl bg-blue-500/20 flex items-center justify-center text-blue-400 group-hover:bg-blue-500 group-hover:text-white transition-colors">
              <Briefcase className="h-6 w-6" />
            </div>
            <h2 className="text-2xl font-bold font-heading">Interview Mode</h2>
            <p className="text-muted-foreground">
              Structured mock interviews with precise feedback on clarity and confidence.
            </p>
          </div>
        </Link>
      </div>
    </main>
  );
}
