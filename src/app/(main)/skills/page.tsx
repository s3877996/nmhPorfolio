"use client";

import React from "react";
import { motion } from "framer-motion";
import {
  ArrowUpRight,
  Search,
  Workflow,
  Layers,
  Terminal,
  CheckCircle2,
  Brain
} from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import Link from "next/link";


const BA_CAPABILITIES = [
  {
    id: "requirements",
    icon: Search,
    title: "Requirements Engineering",
    bullets: [
      "Requirements Elicitation & Analysis to align multi-department business goals.",
      "Stakeholder Management across diverse user groups, engineering teams, and clients.",
      "Comprehensive System Documentation, writing clear and production-ready SRS and BRD."
    ],
    tags: ["Elicitation", "Stakeholder Management", "SRS / BRD"]
  },
  {
    id: "modeling",
    icon: Workflow,
    title: "Process & Product Logic",
    bullets: [
      "Business Process Modeling (BPMN) to map complex operational and system workflows.",
      "Detailed Use Cases and comprehensive User Flows to streamline engineering onboarding.",
      "Feature Prioritization using value-driven frameworks to maximize ROI and avoid scope creep."
    ],
    tags: ["BPMN", "Use Cases / User Flows", "Feature Prioritization"]
  },
  {
    id: "agile",
    icon: Layers,
    title: "Product & Agile Management",
    bullets: [
      "Product Backlog Management, defining clean user stories and acceptance criteria.",
      "Sprint Planning, Scrum Ceremonies management, and mapping long-term Product Roadmaps.",
      "End-to-End SDLC Delivery tracking to ensure functional alignment and successful UAT."
    ],
    tags: ["Agile / Scrum", "Product Roadmap", "SDLC Delivery"]
  }
];


export default function CapabilitiesPage() {
  return (
    <div className="min-h-screen bg-white pb-24 font-sans selection:bg-[#9fe870] selection:text-[#163300]">
      
      {/* 1. HERO SECTION */}
      <section className="pt-20 pb-12">
        <div className="container max-w-6xl mx-auto px-6">
          <motion.div
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            className="space-y-6"
          >
            <div className="flex items-center gap-3">
              <div className="h-1 w-10 bg-[#9fe870] rounded-full" />
              <span className="text-[10px] font-bold uppercase tracking-[0.2em] text-[#868685]">
                Methodology & Skills
              </span>
            </div>

            <h1 className="text-4xl md:text-6xl font-extrabold text-[#0e0f0c] leading-[1.1] tracking-tight uppercase">
              Business Thinking.<br />
              <span className="text-[#9fe870]">Technical Execution.</span>
            </h1>

            <p className="text-[#454745] max-w-2xl text-base md:text-lg font-medium leading-relaxed">
              Leveraging a strong Software Engineering background to bridge communication gaps and translate high-level business objectives into high-performing digital solutions.
            </p>
          </motion.div>
        </div>
      </section>

{/* 2. CAPABILITIES GRID - FOCUSED ENTIRELY ON BA SKILLS */}
      <section className="container max-w-6xl mx-auto px-6 py-8">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {BA_CAPABILITIES.map((cap, idx) => (
            <motion.div
              key={cap.id}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: idx * 0.1 }}
              className="flex"
            >
              <Card className="w-full border border-transparent bg-[#f8f9f8] rounded-[24px] overflow-hidden transition-all duration-300 hover:shadow-xl hover:bg-white hover:border-[#0e0f0c]/5 group flex flex-col">
                <CardContent className="p-8 flex flex-col flex-1">
                  <div className="w-12 h-12 rounded-xl bg-[#0e0f0c] flex items-center justify-center mb-6 transition-transform duration-300 group-hover:scale-110 shrink-0">
                    <cap.icon className="w-6 h-6 text-[#9fe870]" />
                  </div>
                  
                  <div className="flex-1 space-y-4">
                    <h3 className="text-xl font-black text-[#0e0f0c] leading-tight uppercase tracking-tight">
                      {cap.title}
                    </h3>
                    
                    <ul className="space-y-3.5">
                      {cap.bullets.map((bullet, i) => (
                        <li key={i} className="flex gap-3 items-start">
                          <CheckCircle2 className="mt-0.5 w-4 h-4 text-[#9fe870] shrink-0" />
                          <p className="text-sm text-[#454745] font-medium leading-relaxed">
                            {bullet}
                          </p>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div className="mt-8 pt-6 border-t border-[#0e0f0c]/5 flex flex-wrap gap-1.5 shrink-0">
                    {cap.tags.map(tag => (
                      <span key={tag} className="text-[9px] font-bold uppercase tracking-wider text-[#868685] bg-white px-2 py-1 rounded-md border border-[#0e0f0c]/5">
                        {tag}
                      </span>
                    ))}
                  </div>
                </CardContent>
              </Card>
            </motion.div>
          ))}
        </div>
      </section>

      {/* 3. TECHNICAL ADVANTAGE - LAYOUT NGUYÊN BẢN CỦA BẠN ĐƯỢC GIỮ NGUYÊN */}
      <section className="mt-16 mx-4 md:mx-6 rounded-[40px] bg-[#0e0f0c] py-20 px-8 relative overflow-hidden">
        <div className="absolute top-0 right-0 w-[500px] h-[500px] bg-[#9fe870]/10 blur-[130px] rounded-full pointer-events-none" />
        
        <div className="container max-w-6xl mx-auto relative z-10 space-y-16">
          
          {/* TẦNG 1: INTRO & BA DESIGN/SOFT TOOLS */}
          <div className="grid md:grid-cols-2 gap-12 items-start">
            {/* LEFT: THE ENGINEERING EDGE INTRO */}
            <div className="space-y-6">
              <Badge className="bg-[#9fe870] text-[#163300] hover:bg-[#9fe870] border-none px-3 py-1 text-[10px] font-bold uppercase tracking-wider">
                The Engineering Edge
              </Badge>
              <h2 className="text-3xl md:text-5xl font-black text-white uppercase tracking-tight leading-tight">
                Not just a BA.<br />
                <span className="text-[#9fe870]">A Technical Partner.</span>
              </h2>
              <p className="text-[#868685] text-sm md:text-base font-medium leading-relaxed max-w-xl">
                Holding a Bachelor of Engineering in Software Engineering from RMIT, I possess a robust systems-thinking approach. This unique background allows me to challenge technical solutions, inspect source code, and directly collaborate with engineers on infrastructure without communication overhead.
              </p>
            </div>

            {/* RIGHT: WIREFRAMING TOOLS & SOFT SKILLS MAPPING */}
            <div className="bg-white/5 border border-white/10 rounded-3xl p-8 backdrop-blur-sm">
              <h4 className="text-[#9fe870] font-bold uppercase tracking-widest text-[10px] mb-6">Execution Tools & Leadership</h4>
              <div className="space-y-3.5">
                {[
                  "Figma Wireframing & Prototyping",
                  "Microsoft Visio / Miro / Lucidchart Architecture",
                  "Cross-functional Collaboration & Communication",
                  "Critical Thinking, Reading & Research",
                  "Documentation Strategy & Knowledge Management",
                  "Technical Project Ownership & Team Leadership"
                ].map((skill) => (
                  <div key={skill} className="flex justify-between items-center border-b border-white/5 pb-2 last:border-none last:pb-0">
                    <span className="text-white font-semibold text-xs uppercase tracking-tight">{skill}</span>
                    <CheckCircle2 className="w-3.5 h-3.5 text-[#9fe870] shrink-0" />
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* TẦNG 2: 3 TECHNICAL CARDS TRÊN CÙNG MỘT HÀNG NGANG */}
          <div className="space-y-6">
            <div className="border-t border-white/10 pt-8">
              <h4 className="text-[#9fe870] font-bold uppercase tracking-widest text-[10px]">Verified Technical Expertise</h4>
            </div>
            
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {/* Card 1: Frontend */}
              <div className="p-6 rounded-2xl bg-white/5 border border-white/10 flex flex-col justify-between space-y-4 hover:border-[#9fe870]/40 transition-all duration-300 group">
                <div className="space-y-3">
                  <Terminal className="text-[#9fe870] w-6 h-6 transition-transform group-hover:scale-110 duration-300" />
                  <h4 className="text-white font-bold text-sm uppercase tracking-wider">Full-Stack Execution</h4>
                  <p className="text-white/50 text-xs leading-relaxed">
                    Ready to materialize high-fidelity prototypes and portfolios using Next.js, Tailwind CSS, and Shadcn UI with structured data management.
                  </p>
                </div>
                <div className="flex flex-wrap gap-1 pt-2">
                  {["Next.js", "Tailwind", "Shadcn UI", "Git"].map(t => (
                    <span key={t} className="text-[9px] font-bold text-white/40 bg-white/5 px-1.5 py-0.5 rounded">{t}</span>
                  ))}
                </div>
              </div>

              {/* Card 2: Backend & AI */}
              <div className="p-6 rounded-2xl bg-white/5 border border-white/10 flex flex-col justify-between space-y-4 hover:border-[#9fe870]/40 transition-all duration-300 group">
                <div className="space-y-3">
                  <Brain className="text-[#9fe870] w-6 h-6 transition-transform group-hover:scale-110 duration-300" />
                  <h4 className="text-white font-bold text-sm uppercase tracking-wider">AI & Backend Pipeline</h4>
                  <p className="text-white/50 text-xs leading-relaxed">
                    Experienced in architecting service logic and seamless integration of NLP/AI pipelines through customized Flask RESTful APIs.
                  </p>
                </div>
                <div className="flex flex-wrap gap-1 pt-2">
                  {["Python", "Flask", "AI/NLP", "Docker"].map(t => (
                    <span key={t} className="text-[9px] font-bold text-white/40 bg-white/5 px-1.5 py-0.5 rounded">{t}</span>
                  ))}
                </div>
              </div>

              {/* Card 3: Cloud & Infra */}
              <div className="p-6 rounded-2xl bg-white/5 border border-white/10 flex flex-col justify-between space-y-4 hover:border-[#9fe870]/40 transition-all duration-300 group">
                <div className="space-y-3">
                  <div className="w-6 h-6 rounded-full border border-[#9fe870] flex items-center justify-center transition-transform group-hover:scale-110 duration-300">
                    <span className="w-1.5 h-1.5 rounded-full bg-[#9fe870]" />
                  </div>
                  <h4 className="text-white font-bold text-sm uppercase tracking-wider">Cloud, Infra & IoT</h4>
                  <p className="text-white/50 text-xs leading-relaxed">
                    Proficient in hosting environments like AWS (EC2, S3), relational databases (MySQL, PostgreSQL), Firebase, and OpenWRT firmware customization.
                  </p>
                </div>
                <div className="flex flex-wrap gap-1 pt-2">
                  {["AWS", "Firebase", "SQL", "OpenWRT"].map(t => (
                    <span key={t} className="text-[9px] font-bold text-white/40 bg-white/5 px-1.5 py-0.5 rounded">{t}</span>
                  ))}
                </div>
              </div>
            </div>
          </div>

          {/* TẦNG 3: GLOBAL COMMUNICATION EDGE (BẢNG NGÔN NGỮ CHẠY CUỐI BẢN) */}
          <div className="pt-8 border-t border-white/10">
            <h4 className="text-[#9fe870] font-bold uppercase tracking-widest text-[10px] mb-4">Global Communication Edge</h4>
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
              <div className="p-4 rounded-xl bg-white/5 border border-white/10 flex items-center justify-between">
                <div>
                  <p className="text-white font-black text-sm">English</p>
                  <p className="text-[#868685] text-[9px] font-bold uppercase mt-0.5 tracking-wider">Professional Edge</p>
                </div>
                <span className="text-[10px] font-bold text-[#9fe870] bg-[#9fe870]/10 px-2 py-0.5 rounded">RMIT Degree</span>
              </div>
              <div className="p-4 rounded-xl bg-white/5 border border-white/10 flex items-center justify-between">
                <div>
                  <p className="text-white font-black text-sm">Japanese</p>
                  <p className="text-[#868685] text-[9px] font-bold uppercase mt-0.5 tracking-wider">Basic Conversational</p>
                </div>
                <span className="text-[10px] font-bold text-white/60 bg-white/10 px-2 py-0.5 rounded">N5 Level</span>
              </div>
              <div className="p-4 rounded-xl bg-white/5 border border-white/10 flex items-center justify-between">
                <div>
                  <p className="text-white font-black text-sm">Chinese</p>
                  <p className="text-[#868685] text-[9px] font-bold uppercase mt-0.5 tracking-wider">Language Acquisition</p>
                </div>
                <span className="text-[10px] font-bold text-white/40 bg-white/5 px-2 py-0.5 rounded">Learning</span>
              </div>
            </div>
          </div>

        </div>
      </section>


    </div>
  );
}