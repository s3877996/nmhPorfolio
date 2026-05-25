"use client";

import { Card, CardContent } from "@/components/ui/card";
import { Mail, Phone, Cpu, Zap, Shield, ArrowUpRight } from "lucide-react";
import Link from "next/link";
import { Button } from "@/components/ui/button";
import { motion } from "framer-motion";
import NeuralNetworkCanvas from "@/components/NeuralNetworkCanvas";

// LinkedIn Icon Component
const Linkedin = ({ className }: { className?: string }) => (
  <svg
    xmlns="http://www.w3.org/2000/svg"
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="2"
    strokeLinecap="round"
    strokeLinejoin="round"
    className={className}
  >
    <path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z" />
    <rect width="4" height="12" x="2" y="9" />
    <circle cx="4" cy="4" r="2" />
  </svg>
);

export default function HireMePage() {
  const contacts = [
    { icon: Mail, label: "Email", value: "95nguyenminhhien@gmail.com", href: "mailto:95nguyenminhhien@gmail.com" },
    { icon: Phone, label: "Phone", value: "(+84) 938 378 867", href: "tel:+84938378867" },
    { icon: Linkedin, label: "LinkedIn", value: "linkedin.com/in/hien261025", href: "https://linkedin.com/in/hien261025" },
  ];

  // const valueProps = [
  //   { title: "Technical", label: "Infrastructure", icon: Cpu },
  //   { title: "AI & LLM", label: "Innovation", icon: Zap },
  //   { title: "Strategic", label: "Delivery", icon: Shield },
  // ];

  return (
    <div className="min-h-screen bg-white pb-24 font-sans selection:bg-[#9fe870] selection:text-[#163300]">
      
      {/* 1. HERO SECTION (Layout đồng bộ hoàn toàn) */}
      <section className="pt-12 pb-16 relative overflow-hidden">
        <div className="container max-w-6xl mx-auto px-6">
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-12">
            
            {/* LEFT: TEXT CONTENT */}
            <motion.div
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              className="space-y-6 lg:max-w-2xl"
            >
              <div className="flex items-center gap-3">
                <div className="h-1 w-12 bg-[#9fe870] rounded-full" />
                <span className="text-[11px] font-bold uppercase tracking-[0.4em] text-[#868685]">
                  Let&apos;s Connect 
                </span>
              </div>

              <h1 className="text-4xl md:text-6xl font-extrabold text-[#0e0f0c] leading-[1.1] tracking-tight uppercase">
                Engineering <br />
                <span className="text-[#9fe870]">Impactful</span> Solutions
              </h1>

              <p className="text-[#454745] font-medium text-base md:text-lg leading-relaxed">
                I’m currently open to international opportunities and product-driven teams. Let’s connect and explore how I can contribute to your next system or product.
              </p>

              <div className="flex flex-wrap gap-4 pt-4">
                <Button 
                  asChild 
                  className="bg-[#0e0f0c] hover:bg-[#1a1c1a] text-[#9fe870] rounded-full px-8 h-12 font-bold text-sm transition-transform hover:scale-105 active:scale-95 uppercase tracking-widest"
                >
                  <Link href="mailto:95nguyenminhhien@gmail.com">Work With Me</Link>
                </Button>
                <Button 
                  variant="outline" 
                  asChild 
                  className="border-[#0e0f0c]/10 bg-transparent text-[#0e0f0c] hover:bg-[#f8f9f8] rounded-full px-8 h-12 font-bold text-sm transition-transform hover:scale-105 uppercase tracking-widest"
                >
                  <Link href="/projects">Portfolio</Link>
                </Button>
              </div>
            </motion.div>

            <div className="hidden lg:block shrink-0">
              <NeuralNetworkCanvas />
            </div>

          </div>
        </div>
      </section>

      {/* 2. CONTACT CARDS (Thiết kế lại theo style Bold) */}
      <section className="container max-w-6xl mx-auto px-6 py-12">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {contacts.map((item, idx) => {
            const Icon = item.icon;
            return (
              <motion.div
                key={item.label}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ delay: idx * 0.1 }}
                viewport={{ once: true }}
              >
                <Link href={item.href} target="_blank" className="block h-full group">
                  <Card className="h-full border-none bg-[#f8f9f8] rounded-[32px] overflow-hidden group hover:bg-[#0e0f0c] transition-all duration-500">
                    <CardContent className="p-8 flex flex-col items-start gap-6">
                      <div className="w-12 h-12 rounded-2xl bg-white flex items-center justify-center shadow-sm group-hover:bg-[#9fe870] transition-colors duration-500">
                        <Icon className="w-5 h-5 text-[#0e0f0c]" />
                      </div>
                      <div className="space-y-1.5 w-full">
                        <p className="text-[10px] font-bold text-[#868685] group-hover:text-[#9fe870]/70 uppercase tracking-widest transition-colors">
                          {item.label}
                        </p>
                        <p className="text-base font-bold text-[#0e0f0c] group-hover:text-white transition-colors truncate">
                          {item.value}
                        </p>
                      </div>
                      <div className="pt-4 w-full border-t border-[#0e0f0c]/5 group-hover:border-white/10 flex justify-end">
                         <ArrowUpRight className="w-4 h-4 text-[#868685] group-hover:text-[#9fe870] transition-colors" />
                      </div>
                    </CardContent>
                  </Card>
                </Link>
              </motion.div>
            );
          })}
        </div>
      </section>

      {/* 3. FOOTER QUOTE */}
      <section className="mt-16 text-center">
        <p className="text-[10px] font-bold text-[#868685] uppercase tracking-[0.4em]">
          Available for international product roles
        </p>
      </section>
    </div>
  );
}