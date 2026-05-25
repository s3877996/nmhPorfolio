"use client";

import { notFound } from "next/navigation";
import { useState, useRef } from "react";
import { PROJECTS } from "@/features/projects/constants";
import { Project, ArtifactItem } from "@/features/projects/types";
import Link from "next/link";
import Image from "next/image";

interface CarouselProps {
  images: string[];
  title?: string;
}

function cn(...classes: (string | false | undefined | null)[]) {
  return classes.filter(Boolean).join(" ");
}

/* ============================================================
    IMAGE CAROUSEL
   ============================================================ */

function Carousel({ images, title }: CarouselProps) {
  const [active, setActive] = useState(0);
  const startX = useRef(0);
  const prev = () => setActive((a) => (a === 0 ? images.length - 1 : a - 1));
  const next = () => setActive((a) => (a === images.length - 1 ? 0 : a + 1));
  const onTouchStart = (e: React.TouchEvent) => { startX.current = e.touches[0].clientX; };
  const onTouchEnd = (e: React.TouchEvent) => {
    const delta = e.changedTouches[0].clientX - startX.current;
    // eslint-disable-next-line @typescript-eslint/no-unused-expressions
    if (Math.abs(delta) > 40) delta < 0 ? next() : prev();
  };
  const onMouseDown = (e: React.MouseEvent) => { startX.current = e.clientX; };
  const onMouseUp = (e: React.MouseEvent) => {
    const delta = e.clientX - startX.current;
    // eslint-disable-next-line @typescript-eslint/no-unused-expressions
    if (Math.abs(delta) > 40) delta < 0 ? next() : prev();
  };
  if (!images || images.length === 0) return null;
  return (
    <div className="relative group select-none">
      <div
        className="relative overflow-hidden rounded-2xl bg-[#F3F7EE] border border-[rgba(17,18,17,0.08)] aspect-video cursor-grab active:cursor-grabbing"
        onMouseDown={onMouseDown} onMouseUp={onMouseUp}
        onTouchStart={onTouchStart} onTouchEnd={onTouchEnd}
      >
        {images.map((src, i) => (
          <Image key={i} src={src} alt={`${title ?? "artifact"} – ${i + 1}`} fill
            sizes="(max-width: 768px) 100vw, 55vw"
            className={cn("absolute inset-0 object-contain transition-opacity duration-500", i === active ? "opacity-100 z-10" : "opacity-0 z-0")}
            draggable={false}
          />
        ))}
        <div className="absolute top-3 right-3 px-2.5 py-1 bg-[#111211]/60 backdrop-blur-sm rounded-full text-[10px] font-bold tracking-widest text-white/70 z-20">
          {active + 1} / {images.length}
        </div>
        {images.length > 1 && (
          <>
            <button onClick={prev} aria-label="Previous image" className="absolute left-3 top-1/2 -translate-y-1/2 w-10 h-10 rounded-full bg-white/90 backdrop-blur-sm border border-[rgba(17,18,17,0.12)] text-[#111211] sm:opacity-0 sm:group-hover:opacity-100 transition-all duration-200 hover:scale-105 flex items-center justify-center text-lg font-black shadow-sm z-20">‹</button>
            <button onClick={next} aria-label="Next image" className="absolute right-3 top-1/2 -translate-y-1/2 w-10 h-10 rounded-full bg-white/90 backdrop-blur-sm border border-[rgba(17,18,17,0.12)] text-[#111211] sm:opacity-0 sm:group-hover:opacity-100 transition-all duration-200 hover:scale-105 flex items-center justify-center text-lg font-black shadow-sm z-20">›</button>
          </>
        )}
      </div>
      {images.length > 1 && (
        <div className="flex justify-center gap-2 mt-3">
          {images.map((_, i) => (
            <button key={i} onClick={() => setActive(i)} aria-label={`Go to image ${i + 1}`}
              className={cn("h-1.5 rounded-full transition-all duration-300", i === active ? "w-7 bg-[#C8F060]" : "w-2 bg-[#DCF7A0] hover:bg-[#C8F060]/60")}
            />
          ))}
        </div>
      )}
      {images.length > 1 && (
        <div className="flex gap-2 mt-3 overflow-x-auto pb-1 no-scrollbar">
          {images.map((src, i) => (
            <button key={i} onClick={() => setActive(i)}
              className={cn("flex-shrink-0 w-20 h-14 rounded-xl overflow-hidden border-2 transition-all duration-200", i === active ? "border-[#C8F060] opacity-100 shadow-md" : "border-transparent opacity-40 hover:opacity-70")}
            >
              <div className="relative w-full h-full">
                <Image src={src} alt={`thumb-${i}`} fill sizes="80px" className="object-cover" />
              </div>
            </button>
          ))}
        </div>
      )}
    </div>
  );
}

/* ============================================================
   ARTIFACT ICONS & LABELS
   ============================================================ */

const ARTIFACT_ICONS: Record<string, React.ReactNode> = {
  bpmn: (<svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="#C8F060" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><rect x="2" y="3" width="6" height="5" rx="1.5"/><rect x="16" y="3" width="6" height="5" rx="1.5"/><rect x="9" y="16" width="6" height="5" rx="1.5"/><path d="M5 8v3.5a1 1 0 001 1h12a1 1 0 001-1V8"/><line x1="12" y1="12.5" x2="12" y2="16"/></svg>),
  usecases: (<svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="#C8F060" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><circle cx="12" cy="8" r="3"/><path d="M6 20v-1a6 6 0 0112 0v1"/><ellipse cx="12" cy="13" rx="7" ry="4" strokeDasharray="3 2"/></svg>),
  ui: (<svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="#C8F060" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><rect x="2" y="3" width="20" height="14" rx="2"/><path d="M8 21h8M12 17v4"/><path d="M6 7h.01M9 7h6"/></svg>),
  documents: (<svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="#C8F060" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M14 2H6a2 2 0 00-2 2v16a2 2 0 002 2h12a2 2 0 002-2V8z"/><polyline points="14 2 14 8 20 8"/><line x1="8" y1="13" x2="16" y2="13"/><line x1="8" y1="17" x2="12" y2="17"/></svg>),
  dataModel: (<svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="#C8F060" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><ellipse cx="12" cy="5" rx="9" ry="3"/><path d="M21 12c0 1.66-4 3-9 3s-9-1.34-9-3"/><path d="M3 5v14c0 1.66 4 3 9 3s9-1.34 9-3V5"/></svg>),
  flow: (<svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="#C8F060" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><polyline points="22 12 18 12 15 21 9 3 6 12 2 12"/></svg>),
  prototype: (<svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="#C8F060" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M12 2L2 7l10 5 10-5-10-5z"/><path d="M2 17l10 5 10-5"/><path d="M2 12l10 5 10-5"/></svg>),
};

const ARTIFACT_LABELS: Record<string, string> = {
  bpmn: "BPMN 2.0 Flows", usecases: "Use Case Diagrams", ui: "UX / UI Mockups",
  documents: "Documentation", dataModel: "Data Model", flow: "Flow Diagram", prototype: "Prototype",
};

/* ============================================================
   ARTIFACT SECTION
   ============================================================ */

function ArtifactSection({ type, item }: { type: string; item: ArtifactItem }) {
  return (
    <div className="group p-5 sm:p-6 rounded-2xl sm:rounded-3xl border border-[rgba(17,18,17,0.09)] bg-[#FAFBF8] hover:border-[rgba(200,240,96,0.55)] hover:shadow-lg hover:shadow-[rgba(200,240,96,0.08)] transition-all duration-300 space-y-4">
      <div className="flex items-start gap-3.5">
        <div className="w-10 h-10 sm:w-11 sm:h-11 rounded-xl sm:rounded-2xl bg-[#111211] flex items-center justify-center flex-shrink-0 group-hover:bg-[#1A3300] transition-colors duration-300">
          {ARTIFACT_ICONS[type] ?? <span className="text-[#C8F060] text-xs font-black">◆</span>}
        </div>
        <div className="min-w-0">
          <p className="text-[9px] font-black uppercase tracking-[0.25em] text-[#7A7D79] mb-0.5">{ARTIFACT_LABELS[type] ?? type}</p>
          <h4 className="font-black text-[#111211] text-sm sm:text-base leading-tight tracking-tight">{item.title}</h4>
        </div>
      </div>
      {item.description && <p className="text-sm text-[#3F4140] leading-relaxed pl-[3.375rem]">{item.description}</p>}
      {item.externalLink && (
        <div className="pl-[3.375rem]">
          <a href={item.externalLink} target="_blank" rel="noopener noreferrer"
            className="inline-flex items-center gap-2 px-5 py-2.5 bg-[#111211] text-[#C8F060] rounded-xl text-[10px] font-black uppercase tracking-[0.18em] hover:bg-[#1A3300] hover:scale-[1.02] active:scale-[0.98] transition-all duration-200 shadow-md">
            <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"><path d="M18 13v6a2 2 0 01-2 2H5a2 2 0 01-2-2V8a2 2 0 012-2h6"/><polyline points="15 3 21 3 21 9"/><line x1="10" y1="14" x2="21" y2="3"/></svg>
            View on Figma
          </a>
        </div>
      )}
      {item.images && item.images.length > 0 && (
        <div className="pl-0 sm:pl-[3.375rem]"><Carousel images={item.images} title={item.title} /></div>
      )}
      {item.files && item.files.length > 0 && (
        <div className="flex flex-wrap gap-2 pl-[3.375rem]">
          {item.files.map((f, i) => (
            <a key={i} href={f} target="_blank" rel="noreferrer"
              className="inline-flex items-center gap-2 px-4 py-2 rounded-full border-[1.5px] border-[rgba(200,240,96,0.5)] bg-[#DCF7A0]/40 text-[#1A3300] text-[10px] font-black uppercase tracking-wide transition-all duration-150 hover:scale-105 hover:bg-[#C8F060]/60">
              <svg width="11" height="11" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"><path d="M21 15v4a2 2 0 01-2 2H5a2 2 0 01-2-2v-4"/><polyline points="7 10 12 15 17 10"/><line x1="12" y1="15" x2="12" y2="3"/></svg>
              {f.split("/").pop()}
            </a>
          ))}
        </div>
      )}
    </div>
  );
}

/* ============================================================
   PROCESS STEP
   ============================================================ */

function ProcessStep({ step, index, total }: { step: Project["process"]["steps"][number]; index: number; total: number }) {
  return (
    <div className="relative flex gap-4 sm:gap-6">
      <div className="flex flex-col items-center flex-shrink-0">
        <div className="w-9 h-9 rounded-full border-2 border-[#C8F060] bg-white flex items-center justify-center z-10 shadow-sm">
          <span className="text-[9px] font-black text-[#1A3300] tabular-nums">{String(index + 1).padStart(2, "0")}</span>
        </div>
        {index < total - 1 && <div className="flex-1 w-px bg-gradient-to-b from-[rgba(200,240,96,0.4)] to-transparent mt-2 mb-2 min-h-[2rem]" />}
      </div>
      <div className="pb-8 sm:pb-10 flex-1 min-w-0 pt-1">
        <h4 className="font-black text-[#111211] text-sm sm:text-[15px] uppercase tracking-tight mb-2">{step.name}</h4>
        <p className="text-sm text-[#7A7D79] leading-relaxed mb-3 font-medium">{step.description}</p>
        {step.output && step.output.length > 0 && (
          <div className="flex flex-wrap gap-2">
            {step.output.map((o) => (
              <span key={o} className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-[#F3F7EE] border border-[rgba(26,51,0,0.18)] text-[#1A3300] text-[10px] font-bold">
                <span className="text-[#C8F060]">→</span>{o}
              </span>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}

/* ============================================================
   PAIN POINT CARD
   ============================================================ */

function PainPoint({ text, index }: { text: string; index: number }) {
  return (
    <div className="flex gap-4 p-4 sm:p-5 rounded-2xl border border-[rgba(200,240,96,0.22)] bg-[rgba(200,240,96,0.04)] hover:bg-[rgba(200,240,96,0.09)] hover:border-[rgba(200,240,96,0.45)] transition-all duration-200 group">
      <div className="flex-shrink-0 w-6 h-6 rounded-full bg-[#111211] group-hover:bg-[#1A3300] flex items-center justify-center mt-0.5 transition-colors duration-200">
        <span className="text-[8px] font-black text-[#C8F060] tabular-nums">{String(index + 1).padStart(2, "0")}</span>
      </div>
      <p className="text-sm text-[#3F4140] leading-relaxed font-medium">{text}</p>
    </div>
  );
}

/* ============================================================
   SECTION LABEL
   ============================================================ */

function SectionLabel({ index, title }: { index: string; title: string }) {
  return (
    <div className="flex items-center gap-3 sm:gap-4 mb-7 sm:mb-8">
      <span className="text-[9px] font-black tracking-[0.3em] text-[rgba(200,240,96,0.65)] flex-shrink-0 font-mono">{index}</span>
      <div className="h-px flex-1 bg-[rgba(17,18,17,0.08)]" />
      <h2 className="text-base sm:text-lg font-black text-[#111211] uppercase tracking-tight whitespace-nowrap">{title}</h2>
    </div>
  );
}

/* ============================================================
   STAKEHOLDER TAG
   ============================================================ */

function StakeholderTag({ name }: { name: string }) {
  return (
    <span className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-white border border-[rgba(17,18,17,0.1)] text-[#3F4140] text-[11px] font-semibold hover:border-[rgba(200,240,96,0.5)] hover:bg-[#F3F7EE] transition-all duration-150">
      <span className="w-1.5 h-1.5 rounded-full bg-[#C8F060] flex-shrink-0" />
      {name}
    </span>
  );
}

/* ============================================================
   HIGHLIGHT STAT (for top band)
   ============================================================ */

function HighlightStat({ label, value }: { label: string; value: number | string }) {
  return (
    <div className="flex-1 min-w-[90px] flex flex-col items-center justify-center py-5 px-4 border-r border-white/10 last:border-r-0 group hover:bg-white/5 transition-colors duration-200">
      <p className="text-[clamp(22px,4vw,36px)] font-black text-[#C8F060] leading-none tabular-nums">{value}</p>
      <p className="text-[9px] font-black uppercase text-white/40 tracking-widest mt-2 text-center leading-tight">{label}</p>
    </div>
  );
}

/* ============================================================
   PROJECT META CARD (type / domain / duration / teamSize)
   ============================================================ */

function ProjectMetaCard({ project }: { project: Project }) {
  const items = [
    { icon: (
        <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M20.59 13.41l-7.17 7.17a2 2 0 01-2.83 0L2 12V2h10l8.59 8.59a2 2 0 010 2.82z"/><line x1="7" y1="7" x2="7.01" y2="7"/></svg>
      ), label: "Type", value: project.type },
    { icon: (
        <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><circle cx="12" cy="12" r="10"/><line x1="2" y1="12" x2="22" y2="12"/><path d="M12 2a15.3 15.3 0 010 20M12 2a15.3 15.3 0 000 20"/></svg>
      ), label: "Domain", value: project.domain ?? "—" },
    { icon: (
        <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><rect x="3" y="4" width="18" height="18" rx="2" ry="2"/><line x1="16" y1="2" x2="16" y2="6"/><line x1="8" y1="2" x2="8" y2="6"/><line x1="3" y1="10" x2="21" y2="10"/></svg>
      ), label: "Duration", value: project.duration ?? "—" },
    { icon: (
        <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M17 21v-2a4 4 0 00-4-4H5a4 4 0 00-4 4v2"/><circle cx="9" cy="7" r="4"/><path d="M23 21v-2a4 4 0 00-3-3.87M16 3.13a4 4 0 010 7.75"/></svg>
      ), label: "Team Size", value: project.teamSize ? `${project.teamSize} members` : "—" },
  ];

  return (
    <div className="bg-[#111211] rounded-2xl sm:rounded-3xl overflow-hidden">
      {/* header */}
      <div className="px-5 py-3 border-b border-white/10">
        <p className="text-[9px] font-black uppercase tracking-[0.25em] text-white/40">Project Info</p>
      </div>
      <div className="divide-y divide-white/10">
        {items.map(({ icon, label, value }) => (
          <div key={label} className="flex items-start gap-3 px-5 py-3.5 group hover:bg-white/5 transition-colors duration-150">
            <div className="text-[#C8F060] mt-0.5 flex-shrink-0">{icon}</div>
            <div className="min-w-0 flex-1">
              <p className="text-[9px] font-black uppercase tracking-[0.2em] text-white/35 mb-0.5">{label}</p>
              <p className="text-[12px] font-bold text-white/80 leading-snug">{value}</p>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

/* ============================================================
   MAIN PAGE
   ============================================================ */

export default function ProjectDetailPage({ params }: { params: { slug: string } }) {
  const project = PROJECTS.find((p) => p.slug === params.slug);
  if (!project) notFound();

  const isAnSinhXaHoi = project.slug === "digital-transformation-public";
  const artifactEntries = Object.entries(project.artifacts) as [string, ArtifactItem][];

  // Highlights from outcome — used in the top band
  const highlights = project.outcome.highlights ?? [];

  return (
    <div className="min-h-screen bg-white font-sans selection:bg-[#C8F060] selection:text-[#1A3300]">

      {/* ── BREADCRUMB ── */}
      <nav className="max-w-6xl mx-auto px-4 sm:px-8 pt-6 sm:pt-10">
        <Link href="/projects"
          className="inline-flex items-center gap-2 text-[10px] font-black uppercase tracking-widest text-[#7A7D79] hover:text-[#111211] transition-colors duration-200 group">
          <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" className="group-hover:-translate-x-0.5 transition-transform duration-200">
            <line x1="19" y1="12" x2="5" y2="12" /><polyline points="12 19 5 12 12 5" />
          </svg>
          Portfolio
        </Link>
      </nav>

      {/* ══════════════════════════════════════════════════════════
          HERO — two-column: left = text, right = image
          ══════════════════════════════════════════════════════════ */}
      <section className="max-w-6xl mx-auto px-4 sm:px-8 pt-8 sm:pt-10 pb-0">
        <div className="flex flex-col lg:flex-row lg:items-center gap-10 lg:gap-14">

          {/* LEFT: text content */}
          <div className="flex-1 min-w-0">
            {/* Domain badge */}
            <div className="flex flex-wrap items-center gap-2 sm:gap-3 mb-5">
              <span className="inline-flex items-center gap-2 bg-[#111211] text-[#C8F060] text-[9px] font-black uppercase tracking-widest px-3 py-1.5 rounded-full">
                <span className="w-1.5 h-1.5 rounded-full bg-[#C8F060] animate-pulse" />
                {project.domain ?? project.type}
              </span>
              {project.context.client && (
                <span className="text-[10px] font-bold text-[#7A7D79] hidden sm:inline">
                  {project.context.client}
                </span>
              )}
            </div>

            {/* Title */}
            <h1 className="text-[clamp(28px,6vw,64px)] font-black leading-[1.0] tracking-tighter uppercase text-[#111211] mb-5">
              {project.title}
            </h1>

            {/* Long description */}
            <p className="text-sm sm:text-[16px] text-[#3F4140] leading-relaxed sm:leading-loose max-w-2xl mb-6 font-medium">
              {project.longDescription}
            </p>

            {/* Tags */}
            <div className="flex flex-wrap gap-2">
              {project.tags.map((tag) => (
                <span key={tag}
                  className="px-3 py-1 rounded-full text-[9px] sm:text-[10px] font-black uppercase tracking-wider border border-[rgba(200,240,96,0.45)] text-[#1A3300] bg-[#F3F7EE] hover:bg-[#C8F060]/30 transition-colors duration-150">
                  {tag}
                </span>
              ))}
            </div>
          </div>

          {/* RIGHT: hero image */}
          {project.heroImage && (
            <div className="w-full lg:w-[44%] flex-shrink-0">
              <div className="relative rounded-2xl sm:rounded-[2rem] overflow-hidden aspect-[4/3] shadow-2xl shadow-[rgba(17,18,17,0.14)] border border-[rgba(17,18,17,0.07)]">
                <Image src={project.heroImage} alt={project.title} fill priority className="object-cover" />
                <div className="absolute inset-x-0 bottom-0 h-16 bg-gradient-to-t from-[#111211]/25 to-transparent" />
              </div>
            </div>
          )}
        </div>
      </section>

      {/* ══════════════════════════════════════════════════════════
          HIGHLIGHT STATS BAND (replaces metric pills)
          ══════════════════════════════════════════════════════════ */}
      {highlights.length > 0 && (
        <div className="max-w-6xl mx-auto px-4 sm:px-8 mt-10 sm:mt-12">
          <div className="bg-[#111211] rounded-2xl sm:rounded-3xl overflow-hidden">
            <div className="flex divide-x divide-white/10">
              {highlights.map((h) => (
                <HighlightStat key={h.label} label={h.label} value={h.value} />
              ))}
            </div>
          </div>
        </div>
      )}

      {/* ══════════════════════════════════════════════════════════
          MAIN CONTENT GRID
          ══════════════════════════════════════════════════════════ */}
      <main className="max-w-6xl mx-auto px-4 sm:px-8 pt-12 sm:pt-16 pb-20 sm:pb-28">
        <div className="flex flex-col lg:grid lg:grid-cols-[1fr_290px] gap-10 sm:gap-14 lg:gap-16">

          {/* ── SIDEBAR ── */}
          <aside className="order-1 lg:order-2 lg:sticky lg:top-8 lg:h-fit space-y-4">

            {/* Project Meta card — prominent */}
            <ProjectMetaCard project={project} />

            {/* BA Responsibilities card */}
            <div className="bg-[#FAFBF8] border border-[rgba(17,18,17,0.09)] rounded-2xl sm:rounded-3xl p-5 sm:p-6">
              <h4 className="text-[9px] font-black uppercase tracking-[0.25em] text-[#7A7D79] mb-4 pb-3 border-b border-[rgba(17,18,17,0.07)]">
                My Responsibilities
              </h4>
              <ul className="space-y-3">
                {project.role.responsibilities.map((r, i) => (
                  <li key={i} className="flex gap-3 items-start">
                    <div className="w-1.5 h-1.5 rounded-full bg-[#C8F060] mt-2 flex-shrink-0" />
                    <span className="text-[13px] font-semibold text-[#3F4140] leading-snug">{r}</span>
                  </li>
                ))}
              </ul>
            </div>

            {/* Stakeholders card */}
            {project.role.stakeholders.length > 0 && (
              <div className="bg-white border border-[rgba(17,18,17,0.09)] rounded-2xl sm:rounded-3xl p-5 sm:p-6">
                <h4 className="text-[9px] font-black uppercase tracking-[0.25em] text-[#7A7D79] mb-4">Stakeholders</h4>
                <div className="flex flex-wrap gap-2">
                  {project.role.stakeholders.map((s) => <StakeholderTag key={s} name={s} />)}
                </div>
              </div>
            )}

            {/* Tools card */}
            <div className="bg-white border border-[rgba(17,18,17,0.09)] rounded-2xl sm:rounded-3xl p-5 sm:p-6">
              <h4 className="text-[9px] font-black uppercase tracking-[0.25em] text-[#7A7D79] mb-4">Tools & Stack</h4>
              <div className="flex flex-wrap gap-2">
                {project.tools.map((t) => (
                  <span key={t}
                    className="px-2.5 py-1.5 bg-[#F3F7EE] border border-[rgba(17,18,17,0.08)] rounded-lg text-[11px] font-bold text-[#3F4140] hover:border-[rgba(200,240,96,0.5)] hover:bg-[#DCF7A0]/40 transition-all duration-150">
                    {t}
                  </span>
                ))}
              </div>
            </div>

            {/* CTA card */}
            <div className="bg-[#111211] rounded-2xl sm:rounded-3xl p-5 sm:p-6 text-white">
              <h4 className="font-black uppercase text-xs text-[#C8F060] mb-2">Want to know more?</h4>
              <p className="text-xs text-white/50 mb-5 leading-relaxed font-medium">
                I can walk you through the artifacts, reasoning, and trade-offs behind this project.
              </p>
              <a href="mailto:95nguyenminhhien@gmail.com"
                className="flex items-center justify-center gap-2 w-full py-3.5 bg-[#C8F060] text-[#111211] rounded-xl text-[10px] font-black uppercase tracking-widest hover:bg-[#DCF7A0] hover:scale-[1.02] active:scale-[0.98] transition-all duration-200 shadow-lg shadow-[#C8F060]/20">
                <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"><path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z"/><polyline points="22,6 12,13 2,6"/></svg>
                Send Message
              </a>
            </div>

          </aside>

          {/* ── MAIN CONTENT ── */}
          <div className="order-2 lg:order-1 space-y-14 sm:space-y-20">

            {/* ─────────────────────────────────────────────
                01 — PROJECT CONTEXT
                ───────────────────────────────────────────── */}
            <section id="context">
              <SectionLabel index="01" title="Project Context" />

              {/* Background quote */}
              <blockquote className="text-sm sm:text-[15px] text-[#3F4140] leading-relaxed sm:leading-loose italic border-l-[3px] border-[#C8F060] pl-5 sm:pl-6 mb-8 font-medium">
                {project.context.background}
              </blockquote>

              <div className="space-y-8">

                {/* Pain Points */}
                <div>
                  <h4 className="text-[9px] font-black uppercase tracking-[0.25em] text-[#7A7D79] mb-3.5 flex items-center gap-2">
                    <span className="w-3 h-px bg-[#C8F060]" />Pain Points Identified
                  </h4>
                  <div className="grid gap-2.5">
                    {project.context.problem.map((p, i) => <PainPoint key={i} text={p} index={i} />)}
                  </div>
                </div>

                {/* Core Objectives — dark hover card style */}
                <div>
                  <h4 className="text-[9px] font-black uppercase tracking-[0.25em] text-[#7A7D79] mb-3.5 flex items-center gap-2">
                    <span className="w-3 h-px bg-[#C8F060]" />Core Objectives
                  </h4>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                    {project.context.objectives.map((obj, i) => (
                      <div key={i}
                        className="group flex items-start gap-4 p-5 rounded-2xl bg-[#F3F7EE] border border-transparent hover:bg-[#0e0f0c] transition-all duration-500 cursor-default">
                        {/* number badge */}
                        <div className="w-8 h-8 rounded-xl bg-white flex items-center justify-center flex-shrink-0 shadow-sm group-hover:bg-[#C8F060] transition-colors duration-500">
                          <span className="text-[10px] font-black text-[#1A3300] tabular-nums">
                            {String(i + 1).padStart(2, "0")}
                          </span>
                        </div>
                        <p className="text-[13px] font-semibold text-[#3F4140] leading-snug pt-1 group-hover:text-white transition-colors duration-500">
                          {obj}
                        </p>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </section>

            {/* ─────────────────────────────────────────────
                02 — ANALYSIS JOURNEY
                ───────────────────────────────────────────── */}
            <section id="process">
              <SectionLabel index="02" title="Analysis Journey" />
              <div className="relative">
                {project.process.steps.map((step, i) => (
                  <ProcessStep key={i} step={step} index={i} total={project.process.steps.length} />
                ))}
              </div>
            </section>

            {/* ─────────────────────────────────────────────
                03 — DELIVERABLES
                ───────────────────────────────────────────── */}
            {artifactEntries.length > 0 && (
              <section id="artifacts">
                <SectionLabel index="03" title="Deliverables" />
                <div className="grid gap-4 sm:gap-5">
                  {artifactEntries
                    .filter(([type]) => !(isAnSinhXaHoi && type === "bpmn"))
                    .map(([type, item]) => <ArtifactSection key={type} type={type} item={item} />)}
                </div>
              </section>
            )}

            {/* ─────────────────────────────────────────────
                04 — IMPACT & RESULTS
                ───────────────────────────────────────────── */}
            <section id="outcomes">
              <SectionLabel index="04" title="Impact & Results" />

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-8 sm:gap-10 mb-8 sm:mb-10">
                {/* Strategic Impact */}
                <div>
                  <h4 className="text-[9px] font-black uppercase tracking-[0.25em] text-[#7A7D79] mb-4 flex items-center gap-2">
                    <span className="w-3 h-px bg-[#C8F060]" />Strategic Impact
                  </h4>
                  <ul className="space-y-3.5">
                    {project.outcome.impact.map((item, i) => (
                      <li key={i} className="flex items-start gap-3 text-sm font-medium text-[#3F4140] leading-relaxed">
                        <span className="mt-2 w-1.5 h-1.5 rounded-full bg-[#C8F060] flex-shrink-0" />{item}
                      </li>
                    ))}
                  </ul>
                </div>

                {/* Business Value */}
                {project.outcome.businessValue && (
                  <div>
                    <h4 className="text-[9px] font-black uppercase tracking-[0.25em] text-[#7A7D79] mb-4 flex items-center gap-2">
                      <span className="w-3 h-px bg-[#C8F060]" />Business Value
                    </h4>
                    <ul className="space-y-3.5">
                      {project.outcome.businessValue.map((item, i) => (
                        <li key={i} className="flex items-start gap-3 text-sm italic font-medium text-[#3F4140] leading-relaxed">
                          <span className="text-[#C8F060] flex-shrink-0 mt-0.5 not-italic font-black">★</span>{item}
                        </li>
                      ))}
                    </ul>
                  </div>
                )}
              </div>
            </section>

          </div>{/* end main content */}
        </div>
      </main>
    </div>
  );
}