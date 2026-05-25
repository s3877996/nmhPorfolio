"use client";

import { Badge } from "@/components/ui/badge";
import { Card, CardContent } from "@/components/ui/card";
import {
  Briefcase,
  GraduationCap,
  CheckCircle2,
  Zap,
  ArrowUpRight,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { motion } from "framer-motion";

const TIMELINE_DATA = [
  {
    id: "hnn",
    type: "Work",
    role: "IT Business Analyst",
    organization: "HONEYNET., JSC",
    time: "2025 – Present",
    icon: Zap,
    summary: "Leading requirements and delivery for government digital transformation projects, including web portals and social welfare applications.",
    impact: [
      "Aligned stakeholders early & reduced ambiguity",
      "BPMN Process Modeling & SRS Documentation",
      "Led UAT & smooth product adoption",
    ],
    tags: ["Gov-Tech", "BPMN", "Wireframing"],
  },
  {
    id: "tma",
    type: "Internship",
    role: "Team Leader & AI Dev",
    organization: "TMA Solutions",
    time: "2024",
    icon: Briefcase,
    summary: "Led a 5-member team developing a Smart Meeting Assistant, bridging product leadership with NLP implementation.",
    impact: [
      "Prioritized backlog of 20+ user stories",
      "Achieved 86.19% AI sentiment accuracy",
      "Reduced manual documentation effort",
    ],
    tags: ["AI Product", "Scrum", "NLP"],
  },
  {
    id: "rmit",
    type: "Education",
    role: "B.Eng Software Engineering",
    organization: "RMIT University",
    time: "2020 – 2025",
    icon: GraduationCap,
    summary: "Distinction Graduate. Focused on full-stack development and system thinking in an international environment.",
    impact: [
      "Strong technical credibility for BA roles",
      "Distinction Honours Graduate",
      "Collaborative technical delivery",
    ],
    tags: ["RMIT", "Distinction", "Full-Stack"],
  },
];

export default function ExperiencePage() {
  return (
    <div className="min-h-screen bg-white pb-20 font-sans selection:bg-[#9fe870] selection:text-[#163300]">
      
      {/* 1. HERO SECTION - Scaled for Laptop */}
      <section className="pt-20 pb-12">
        <div className="container max-w-6xl mx-auto px-6">
          <motion.div
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            className="space-y-6"
          >
            <div className="flex items-center gap-3">
              <div className="h-1 w-10 bg-[#0e0f0c] rounded-full" />
              <span className="text-[10px] font-bold uppercase tracking-[0.2em] text-[#868685]">
                Professional Growth
              </span>
            </div>

            {/* Giảm từ 110px xuống 60px trên Desktop */}
            <h1 className="text-4xl md:text-6xl font-extrabold text-[#0e0f0c] leading-[1.1] tracking-tight uppercase">
              Experience <br />
              <span className="text-[#9fe870]">& Education</span>
            </h1>
          </motion.div>
        </div>
      </section>

      {/* 2. EXPERIENCE LIST - Refined Cards */}
      <section className="container max-w-6xl mx-auto px-6 space-y-6">
        {TIMELINE_DATA.map((item, idx) => {
          const Icon = item.icon;
          return (
            <motion.div
              key={item.id}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ delay: idx * 0.1 }}
              viewport={{ once: true }}
            >
              <Card className="border-none bg-[#f8f9f8] rounded-[24px] overflow-hidden transition-all duration-300 hover:shadow-md group border border-transparent hover:border-[#0e0f0c]/5">
                <CardContent className="p-8 md:p-10">
                  <div className="flex flex-col lg:flex-row gap-10">
                    
                    {/* LEFT: Info Block (30%) */}
                    <div className="lg:w-[30%] space-y-6">
                      <div className="flex items-center gap-4">
                        <div className="w-12 h-12 rounded-xl bg-white flex items-center justify-center border border-[#0e0f0c]/5 shadow-sm group-hover:bg-[#9fe870] transition-colors">
                          <Icon className="w-6 h-6 text-[#0e0f0c]" />
                        </div>
                        <div>
                          <Badge className="bg-[#0e0f0c] text-white border-none font-bold text-[9px] uppercase tracking-wider px-2 py-0">
                            {item.type}
                          </Badge>
                          <p className="text-[10px] font-bold text-[#868685] uppercase mt-1 tracking-wider">
                            {item.time}
                          </p>
                        </div>
                      </div>

                      <div className="space-y-1">
                        <h3 className="text-xl md:text-2xl font-bold text-[#0e0f0c] leading-tight uppercase tracking-tight transition-colors group-hover:text-[#9fe870]">
                          {item.role}
                        </h3>
                        <p className="text-[#454745] font-bold text-sm uppercase tracking-wide">
                          {item.organization}
                        </p>
                      </div>

                      <div className="flex flex-wrap gap-1.5">
                        {item.tags.map(tag => (
                          <span key={tag} className="text-[9px] font-bold uppercase tracking-wider text-[#868685] bg-white border border-[#0e0f0c]/5 px-2 py-0.5 rounded-md">
                            {tag}
                          </span>
                        ))}
                      </div>
                    </div>

                    {/* RIGHT: Content Block (70%) */}
                    <div className="lg:w-[70%] flex flex-col justify-between">
                      <div className="space-y-8">
                        <p className="text-base md:text-lg font-medium text-[#454745] leading-relaxed max-w-2xl">
                          {item.summary}
                        </p>

                        <div className="space-y-4">
                          <p className="text-[10px] font-bold uppercase tracking-[0.2em] text-[#868685]">
                            Key Highlights
                          </p>
                          <div className="grid grid-cols-1 md:grid-cols-2 gap-x-8 gap-y-3">
                            {item.impact.map((imp, i) => (
                              <div key={i} className="flex gap-3 text-sm font-semibold text-[#0e0f0c]">
                                <CheckCircle2 className="w-4 h-4 text-[#9fe870] shrink-0 mt-0.5" />
                                {imp}
                              </div>
                            ))}
                          </div>
                        </div>
                      </div>
                      <div className="flex justify-end mt-8">
                        <Button
                          variant="ghost"
                          size="xs"
                          className="text-[#0e0f0c] hover:bg-[#9fe870] hover:text-[#163300] font-bold uppercase text-[10px] tracking-widest px-3 h-8 rounded-full shadow-none transition-all duration-300"
                        >
                          View Details <ArrowUpRight className="ml-1 w-3 h-3" />
                        </Button>
                      </div>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </motion.div>
          );
        })}
      </section>

      {/* 3. CALL TO ACTION - Compact Edition */}
      <section className="container max-w-6xl mx-auto px-6 pt-24">
        <div className="bg-[#9fe870] rounded-[32px] p-10 md:p-16 flex flex-col items-center text-center space-y-6 shadow-xl">
          <h2 className="text-3xl md:text-5xl font-extrabold text-[#163300] leading-tight uppercase tracking-tight">
            Ready for the <br /> next chapter?
          </h2>
          <motion.div whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }}>
            <Button className="bg-[#163300] text-[#9fe870] hover:bg-[#0e0f0c] hover:text-white rounded-full h-14 px-10 text-[10px] font-bold uppercase tracking-widest transition-all shadow-lg">
              Download Full Resume <ArrowUpRight className="ml-2 w-4 h-4" />
            </Button>
          </motion.div>
        </div>
      </section>
    </div>
  );
}