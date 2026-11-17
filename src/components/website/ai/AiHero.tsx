"use client";

import React from "react";
import { ArrowRight } from "lucide-react";
import { openContactModal } from "@/components/ContactModal";
import ScrollReveal from "@/components/ScrollReveal";

export default function AiHero() {
  return (
    <section className="relative pt-20 pb-10 sm:pt-24 sm:pb-12 lg:pt-16 lg:pb-14 bg-white border-b border-slate-100 overflow-hidden">
      <div className="absolute inset-0 bg-gradient-to-tr from-slate-50 via-white to-purple-50/20 pointer-events-none" />

      <div className="max-w-6xl 2xl:max-w-7xl mx-auto px-6 w-full relative z-10 flex flex-col lg:flex-row gap-10 items-center lg:items-start">

        {/* Left Content Column */}
        <ScrollReveal direction="left" className="space-y-5 flex-grow max-w-2xl order-last lg:order-first">
          <h1 className="text-3xl sm:text-4xl lg:text-5xl font-bold tracking-tight text-slate-900 leading-tight">
            AI, Machine Learning & Generative AI Solutions <span className="bg-gradient-to-r from-purple-600 via-pink-600 to-indigo-600 bg-clip-text text-transparent">for Intelligent Business</span>
          </h1>

          <div className="space-y-3 text-slate-600 text-xs sm:text-sm font-normal leading-relaxed text-justify sm:text-left">
            <p>
              Artificial Intelligence is moving beyond experimentation and becoming part of how modern businesses operate, make decisions and create digital experiences. Digital Raiz develops practical AI, Machine Learning and Generative AI solutions that connect emerging technology with meaningful business opportunities.
            </p>
            <p>
              Our approach is built around the problem first. We identify where intelligence, automation or data-driven decision-making can create genuine value, then design technology around that objective. The result is not AI for the sake of AI, but purposeful solutions designed to work within real business environments.
            </p>
          </div>

          <div className="flex flex-wrap gap-4 pt-1">
            <button
              type="button"
              onClick={() => openContactModal("Artificial Intelligence")}
              className="inline-flex items-center gap-2.5 py-3.5 px-7 rounded-full bg-gradient-to-r from-purple-600 via-pink-600 to-indigo-600 hover:from-purple-700 hover:to-indigo-700 text-white text-[10px] font-black uppercase tracking-widest shadow-md hover:scale-[1.02] transition-all duration-300 active:scale-95 group border-0 cursor-pointer pointer-events-auto touch-manipulation min-h-[44px]"
            >
              <span>Build AI Solutions</span>
              <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-0.5 transition-transform duration-200" />
            </button>
          </div>
        </ScrollReveal>

        {/* Right Visual AI Architecture Image Stage */}
        <ScrollReveal direction="right" delay={150} className="w-full lg:w-[540px] shrink-0 order-first lg:order-last">
          <img
            src="/cloud-and-devops/ai-ml-genai.webp"
            alt="AI Machine Learning & Generative AI Architecture"
            className="w-full h-auto object-contain select-none pointer-events-none"
            style={{ imageRendering: '-webkit-optimize-contrast' }}
          />
        </ScrollReveal>

      </div>
    </section>
  );
}
