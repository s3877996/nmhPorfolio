"use client";

import Link from "next/link";
import Image from "next/image";
import { motion } from "framer-motion";
import { ArrowUpRight } from "lucide-react";
import { Project } from "../types";

/* ─── Placeholder theo style mới (Sạch sẽ, tone xám) ─── */
function ImagePlaceholder() {
  return (
    <div className="absolute inset-0 flex items-center justify-center bg-[#f2f2f2]">
      <svg viewBox="0 0 64 64" width="48" height="48" fill="none"
        stroke="#868685" strokeWidth={1.2}>
        <rect x="8" y="10" width="48" height="34" rx="3" />
        <path d="M20 44v8M44 44v8M14 52h36" />
        <path d="M14 34h36" />
      </svg>
    </div>
  );
}

export function ProjectCard({ project }: { project: Project }) {
  // Lấy metrics giống hệt logic cũ của bạn
  const metrics = [
    project.metrics.bpmn      && { val: project.metrics.bpmn,       lbl: "BPMN"    },
    project.metrics.screens   && { val: project.metrics.screens,    lbl: "Screens" },
    project.metrics.testCases && { val: project.metrics.testCases,  lbl: "Tests"   },
    project.metrics.actors    && { val: project.metrics.actors,     lbl: "Actors"  },
  ].filter(Boolean).slice(0, 2) as { val: number; lbl: string }[];

  return (
    <motion.div
      whileHover={{ y: -4 }}
      transition={{ duration: 0.25, ease: "easeOut" }}
      className="h-full"
    >
      <Link href={`/projects/${project.slug}`} className="group block h-full">
        <article className="flex flex-col h-full bg-[#f8f9f8] rounded-[24px] overflow-hidden transition-all duration-300 border border-transparent hover:border-[#0e0f0c]/5 hover:bg-[#f2f5f1]">
          
          {/* ── IMAGE SECTION (Giữ nguyên tỉ lệ 16/10) ── */}
          <div className="relative w-full aspect-[16/10] overflow-hidden flex-shrink-0 bg-[#e5e7eb]">
            {project.heroImage ? (
              <Image
                src={project.heroImage}
                alt={project.title}
                fill
                className="object-cover transition-transform duration-700 ease-in-out group-hover:scale-105"
                sizes="(max-width: 768px) 100vw, 33vw"
              />
            ) : (
              <ImagePlaceholder />
            )}

            {/* Overlay Gradient (Kín đáo hơn bản cũ) */}
            <div className="absolute inset-0 bg-gradient-to-t from-black/40 to-transparent opacity-60" />

            {/* Type Badge - Top Left */}
            <span className="absolute top-4 left-4 z-10 text-[9px] font-extrabold uppercase tracking-widest px-2.5 py-1 rounded-full bg-[#0e0f0c] text-[#9fe870]">
              {project.type}{project.duration ? ` · ${project.duration}` : ""}
            </span>

            {/* Metrics - Bottom Right (Giữ nguyên logic cũ) */}
            {metrics.length > 0 && (
              <div className="absolute bottom-4 right-4 z-10 flex gap-1.5">
                {metrics.map(({ val, lbl }) => (
                  <div key={lbl} className="flex items-center gap-1.5 px-2.5 py-1 rounded-lg bg-white/90 backdrop-blur-md border border-black/5">
                    <span className="text-[11px] font-bold text-[#0e0f0c]">{val}</span>
                    <span className="text-[8px] font-extrabold uppercase tracking-wider text-[#868685]">{lbl}</span>
                  </div>
                ))}
              </div>
            )}
          </div>

          {/* ── BODY SECTION ── */}
          <div className="flex flex-col flex-1 p-6 md:p-8 space-y-4">
            
            {/* Header Content */}
            <div className="space-y-2">
              <p className="text-[10px] font-extrabold uppercase tracking-[0.2em] text-[#868685]">
                {project.domain ?? "Business Solution"}
              </p>
              <h3 className="text-xl font-bold text-[#0e0f0c] leading-tight uppercase transition-colors group-hover:text-[#163300]">
                {project.title}
              </h3>
              <p className="text-[13px] text-[#454745] font-medium leading-relaxed line-clamp-2">
                {project.shortDescription}
              </p>
            </div>

            {/* Pain Points (Giữ nguyên từ bản cũ của bạn) */}
            {project.context.problem.length > 0 && (
              <div className="pt-4 border-t border-[#0e0f0c]/5">
                <ul className="space-y-2">
                  {project.context.problem.slice(0, 2).map((pain, i) => (
                    <li key={i} className="flex items-start gap-2">
                      <span className="mt-[6px] w-1 h-1 rounded-full bg-[#9fe870] flex-shrink-0" />
                      <span className="text-[11.5px] text-[#868685] font-medium leading-snug">{pain}</span>
                    </li>
                  ))}
                </ul>
              </div>
            )}

            {/* Footer - Tags & CTA (Đồng bộ style thẳng) */}
            <div className="mt-auto pt-6 flex items-center justify-between border-t border-[#0e0f0c]/5">
              <div className="flex flex-wrap gap-2">
                {project.tags.slice(0, 2).map((tag) => (
                  <span key={tag} className="text-[9px] font-extrabold uppercase text-[#868685]">
                    #{tag}
                  </span>
                ))}
              </div>

              <div className="flex items-center gap-1 text-[10px] font-extrabold uppercase tracking-widest text-[#0e0f0c] transition-all group-hover:text-[#9fe870]">
                Details
                <ArrowUpRight className="w-3.5 h-3.5 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
              </div>
            </div>
          </div>
        </article>
      </Link>
    </motion.div>
  );
}