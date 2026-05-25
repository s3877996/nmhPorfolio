"use client";

import { Badge } from "@/components/ui/badge";
import { Card, CardContent } from "@/components/ui/card";
import {
  ShieldAlert,
  Calculator,
  ArrowUpRight,
  Sparkles
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { motion } from "framer-motion";

const ACHIEVEMENTS = [
  {
    type: "Competition",
    title: "ASCIS 2023 Semi-finalist",
    org: "ASEAN Student Contest on Information Security",
    impact: "Top Regional Talent • Cybersecurity Excellence",
    description: "Reached the Semi-final round in one of the most prestigious cybersecurity contests for students in the ASEAN region.",
    icon: ShieldAlert,
    year: "2023",
    color: "#0e0f0c"
  },
  {
    type: "Academic",
    title: "Casio Calculator Math Competition",
    org: "District & HCMC Representative",
    impact: "Analytical Foundation • School Representative",
    description: "Selected to represent the school at both District and Ho Chi Minh City levels, demonstrating strong logical and mathematical foundations.",
    icon: Calculator,
    year: "Secondary",
    color: "#0e0f0c"
  },
];

export default function AchievementsPage() {
  return (
    <div className="min-h-screen bg-white pb-24 font-sans selection:bg-[#9fe870] selection:text-[#163300]">

      {/* HEADER SECTION - Đã chỉnh size đồng bộ (4xl/6xl) */}
      <section className="pt-24 pb-12 relative overflow-hidden">
        <div className="container max-w-6xl mx-auto px-6">
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            className="space-y-6"
          >
            <div className="flex items-center gap-3">
              <div className="h-1 w-12 bg-[#9fe870] rounded-full" />
              <span className="text-[11px] font-bold uppercase tracking-[0.4em] text-[#868685]">
                Success Portfolio
              </span>
            </div>

            <h1 className="text-4xl md:text-6xl font-extrabold text-[#0e0f0c] leading-[1.1] tracking-tight uppercase">
              Awards <br />
              <span className="text-[#9fe870]">& Research</span>
            </h1>

            <p className="text-[#454745] max-w-2xl font-medium text-base md:text-lg leading-relaxed">
              Demonstrating analytical depth, cybersecurity expertise, and the ability to bridge academic research with real-world technical solutions.
            </p>
          </motion.div>
        </div>
      </section>

      {/* ACHIEVEMENTS GRID - Giữ nguyên hiệu ứng HOVER BLACK */}
      <section className="container max-w-6xl mx-auto px-6 py-8">
        <div className="grid grid-cols-1 gap-8">
          {ACHIEVEMENTS.map((item, idx) => {
            const Icon = item.icon;
            return (
              <motion.div
                key={item.title}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ delay: idx * 0.1 }}
                viewport={{ once: true }}
              >
                {/* Giữ nguyên logic hover đổi nền đen và transition 500ms của bạn */}
                <Card className="border-none bg-[#f8f9f8] rounded-[32px] overflow-hidden group hover:bg-[#0e0f0c] transition-all duration-500">
                  <CardContent className="p-8 md:p-12 flex flex-col md:flex-row gap-10 items-start md:items-center">
                    
                    {/* LEFT: META */}
                    <div className="flex md:flex-col justify-between items-start md:w-48 shrink-0 space-y-4">
                      <div className="w-16 h-16 rounded-[24px] bg-white flex items-center justify-center shadow-sm group-hover:bg-[#9fe870] transition-colors duration-500">
                        <Icon className="w-8 h-8 text-[#0e0f0c]" />
                      </div>
                      <div className="space-y-1">
                        <Badge className="bg-[#0e0f0c]/5 text-[#454745] border-none text-[10px] font-bold uppercase tracking-widest group-hover:bg-white/10 group-hover:text-[#9fe870]">
                          {item.type}
                        </Badge>
                        <p className="text-[10px] text-[#868685] font-bold group-hover:text-white/40 block pt-1 uppercase">
                          YEAR: {item.year}
                        </p>
                      </div>
                    </div>

                    {/* RIGHT: CONTENT */}
                    <div className="flex-1 space-y-6">
                      <div className="space-y-2">
                        {/* Chỉnh size chữ tiêu đề Card xuống 2xl/3xl để cân đối hơn */}
                        <h3 className="text-2xl md:text-3xl font-extrabold text-[#0e0f0c] leading-tight group-hover:text-white transition-colors uppercase tracking-tight">
                          {item.title}
                        </h3>
                        <p className="text-[#9fe870] font-bold text-[11px] uppercase tracking-widest">
                          {item.org}
                        </p>
                      </div>

                      <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-[#0e0f0c] text-[#9fe870] text-[10px] font-bold uppercase group-hover:bg-[#9fe870] group-hover:text-[#163300] transition-all border border-transparent group-hover:border-[#9fe870]/20">
                        <Sparkles className="w-3.5 h-3.5" />
                        {item.impact}
                      </div>

                      <p className="text-[#454745] text-sm md:text-base leading-relaxed font-medium group-hover:text-[#868685] transition-colors">
                        {item.description}
                      </p>
                    </div>
                  </CardContent>
                </Card>
              </motion.div>
            );
          })}
        </div>
      </section>

      {/* FOOTER QUOTE - Giữ vững tinh thần Bold & Clean */}
      <section className="mt-12 text-center">
        <p className="text-[10px] font-bold text-[#868685] uppercase tracking-[0.4em]">
          Technical Depth — Analytical Precision
        </p>
      </section>
    </div>
  );
}