"use client";
import { Button } from "@/components/ui/button";
import { Sparkle } from "lucide-react";
import Link from "next/link";
import React from "react";
import { TypeAnimation } from "react-type-animation";

export default function HeroBlock() {
  return (
    <section className="min-h-screen flex flex-col items-center justify-center">
      <div className="container mx-auto px-4 py-20">
        <h1
          className="text-5xl md:text-6xl font-extrabold mb-6 tracking-tight 
            text-center flex gap-2 flex-col items-center"
        >
          Practice real interviews in your browser
          <span className="inline-block bg-indigo-500 text-white shadow-[0_0_20px_#6366f1] px-6 py-2 rounded-lx">
            <TypeAnimation
              sequence={[
                "🖥️ Frontend",
                1000,
                "⚙️ Backend",
                1000,
                "🌐 Fullstack",
                1000,
                "📱 Mobile",
                1000,
                "🔧 DevOps",
                1000,
                "📊 Data",
                1000,
              ]}
              wrapper="span"
              speed={70}
              
              repeat={Infinity}
            />
          </span>
        </h1>

        <p
          className="text-indigo-100 text-lg md:text-xl text-center font-light mb-12  max-w-xl mx-auto 
        leading-relaxed"
        >
          preparing you for your next job interview simulation and feedback
        </p>
        <div className="flex items-center justify-center pb-5">
          <Button
            className="bg-purple-600 text-white rounded-lg px-20 py-6 text-lg font-semibold shadow-lg 
transition duration-300 ease-in-out"
            asChild
          >
            <Link href="/dashboard">
              <Sparkle className="group-hover:rotate-12 transition-transform" />
              Start Practicing Now
            </Link>
          </Button>
        </div>

        <div className="flex items-center justify-center gap-8 text-sm text-slate-200">
          <div className="flex items-center gap-2">
            <div className="w-2 h-2 bg-green-500 rounded-full" />
            5+ interview types
          </div>

          <div className="flex items-center gap-2">
            <div className="w-2 h-2 bg-primary rounded-full" />
            No Credit Card required
          </div>

          <div className="flex items-center gap-2">
            <div className="w-2 h-2 bg-blue-500 rounded-full" />
            Instant Feedback
          </div>
        </div>
      </div>
    </section>
  );
}
