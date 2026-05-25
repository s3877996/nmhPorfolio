"use client";

import React from "react";
import { motion } from "framer-motion";
import { ArrowUpRight, Link, ChevronRight } from "lucide-react";
import { PROJECTS } from "@/features/projects/constants";
import { ProjectCard } from "@/features/projects/components/project-card";
import { Button } from "@/components/ui/button";


export default function ProjectsPage() {
  return (
    <div className="min-h-screen bg-white pb-20 font-sans selection:bg-[#9fe870] selection:text-[#163300]">
      {/* 1. HERO SECTION - Scaled for Laptop (Đồng bộ 100%) */}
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
                Portfolio Archive
              </span>
            </div>

            {/* Chữ thẳng, size 4xl/6xl theo đúng yêu cầu */}
            <h1 className="text-4xl md:text-6xl font-extrabold text-[#0e0f0c] leading-[1.1] tracking-tight uppercase">
              Delivery Journey <br />
              <span className="text-[#9fe870]">From Analysis to Solution Delivery</span>
            </h1>

            <p className="text-[#454745] max-w-xl text-base md:text-lg font-medium leading-relaxed">
              Turning stakeholder needs into structured artifacts and production-ready solutions — with real-world case studies. 
            </p>
          </motion.div>
        </div>
      </section>

      {/* 3. FEATURED PROJECTS */}
      <section className="container max-w-6xl mx-auto px-6 pt-24">
        <div className="flex items-end justify-between mb-12">
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            className="space-y-4"
          >
            <h2 className="text-4xl md:text-5xl font-black text-[#0e0f0c] tracking-tight uppercase">Featured Work</h2>
            <p className="text-[#454745] max-w-4xl-md font-medium text-lg">From Government Digital Transformation to AI-powered products.</p>
          </motion.div>
          <Link href="/projects" className="group hidden md:flex items-center gap-1 text-sm font-black text-[#0e0f0c] hover:text-[#9fe870] transition-colors uppercase tracking-wide">
            All Projects
            <motion.div animate={{ x: [0, 5, 0] }} transition={{ repeat: Infinity, duration: 1.5 }}>
              <ChevronRight className="w-5 h-5" />
            </motion.div>
          </Link>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {PROJECTS.slice(0, 3).map((project, i) => (
            <motion.div
              key={project.slug}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.4, delay: i * 0.1 }}
            >
              <ProjectCard project={project} />
            </motion.div>
          ))}
        </div>
      </section>

      {/* 3. CALL TO ACTION - Compact Edition (Đồng bộ style) */}
      <section className="container max-w-6xl mx-auto px-6 pt-24">
        <div className="bg-[#9fe870] rounded-[32px] p-10 md:p-16 flex flex-col items-center text-center space-y-6 shadow-xl">
          <h2 className="text-3xl md:text-5xl font-extrabold text-[#163300] leading-tight uppercase tracking-tight">
            Ready to build <br /> better systems?
          </h2>
          <motion.div whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }}>
            <Button className="bg-[#163300] text-[#9fe870] hover:bg-[#0e0f0c] hover:text-white rounded-full h-14 px-10 text-[10px] font-bold uppercase tracking-widest transition-all shadow-lg">
              Discuss a Project <ArrowUpRight className="ml-2 w-4 h-4" />
            </Button>
          </motion.div>
        </div>
      </section>
    </div>
  );
}