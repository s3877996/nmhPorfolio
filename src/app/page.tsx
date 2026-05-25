"use client";

import { useEffect, useRef } from "react";
import Link from "next/link";
import { Button } from "@/components/ui/button";
import { PROJECTS } from "@/features/projects/constants";
import { ProjectCard } from "@/features/projects/components/project-card";
import { FileDown, Sparkles, ChevronRight, FileSearch, Brain, GitBranch, Layout, CheckCircle, LineChart } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { motion, useInView, useMotionValue, useSpring } from "framer-motion";
import { ArrowRight } from "griddy-icons";

// Animations
const fadeInUp = {
  initial: { opacity: 0, y: 30 },
  animate: { opacity: 1, y: 0 },
  transition: { duration: 0.6, ease: "easeOut" }
};

const staggerContainer = {
  animate: {
    transition: { staggerChildren: 0.1 }
  }
};

const steps = [
  {
    title: "Business Need & Discovery",
    desc: "Identify core business problems, align strategic goals, and define the initiative's initial scope.",
    icon: FileSearch,
  },
  {
    title: "Stakeholder & Planning",
    desc: "Analyze stakeholders, establish collaboration approaches, and plan the business analysis governance.",
    icon: GitBranch, // Hoặc Users nếu bạn có icon phù hợp hơn
  },
  {
    title: "Elicitation & Analysis",
    desc: "Conduct workshops to elicit requirements, then model, validate, and prioritize stakeholder needs.",
    icon: Brain,
  },
  {
    title: "Solution Design & Definition",
    desc: "Define solution options, map out BPMN processes, and structure clear user stories or SRS.",
    icon: Layout,
  },
  {
    title: "Solution Validation",
    desc: "Ensure the designed solution meets business requirements and support UAT planning.",
    icon: CheckCircle,
  },
  {
    title: "Evaluation & Improvement",
    desc: "Assess the solution's performance post-delivery and identify opportunities for continuous value.",
    icon: LineChart, // Bạn có thể đổi sang TrendingUp hoặc Zap tùy bộ icon
  },
];

function Counter({ value, suffix = "", isSpecial = false }: { value: number; suffix?: string; isSpecial?: boolean }) {
  const ref = useRef<HTMLSpanElement>(null);
  const motionValue = useMotionValue(0);
  const springValue = useSpring(motionValue, { damping: 30, stiffness: 100 });
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  useEffect(() => {
    if (isInView) motionValue.set(value);
  }, [motionValue, isInView, value]);

  useEffect(() => {
    return springValue.on("change", (latest) => {
      if (ref.current) {
        const numericValue = Number(latest.toFixed(0));
        ref.current.textContent = Intl.NumberFormat("en-US").format(numericValue);
      }
    });
  }, [springValue]);

  return (
    <div className="flex flex-col items-center justify-center">
      <div className="flex items-baseline gap-1">
        <span ref={ref} className="text-4xl md:text-6xl font-black text-[#0e0f0c] tabular-nums tracking-tight">
          0
        </span>
        {suffix && !isSpecial && (
          <motion.span
            initial={{ opacity: 0, scale: 0.5 }}
            animate={isInView ? { opacity: 1, scale: 1 } : {}}
            className="text-4xl md:text-6xl font-black text-[#9fe870]"
          >
            {suffix}
          </motion.span>
        )}
      </div>
      {suffix && isSpecial && (
        <motion.span
          initial={{ opacity: 0, y: 10 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          className="text-xl md:text-2xl font-black text-[#9fe870] mt-1"
        >
          {suffix}
        </motion.span>
      )}
    </div>
  );
}

export default function HomePage() {
  const stats = [
    { value: 2, suffix: "+", label: "Years in BA & Product Delivery" },
    { value: 3, suffix: "", label: "Production System Delivered" },
    { value: 12, suffix: "+", label: "Months Backlog Ownership" },
    { value: 62, suffix: "+", label: "Screens & Wireframes Designed" },
  ];

  return (
    <div className="flex flex-col gap-0 pb-20 bg-white font-sans selection:bg-[#9fe870] selection:text-[#163300]">

      {/* 1. HERO SECTION */}
      <section className="relative pt-10 md:pt-10 pb-12 overflow-hidden">
        <div className="container max-w-6xl mx-auto px-6 flex flex-col items-center text-center">
          <motion.div initial="initial" animate="animate" variants={fadeInUp}>
            <Badge className="mb-8 bg-[#9fe870]/20 text-[#163300] hover:bg-[#9fe870]/30 border-none px-4 py-1.5 rounded-full font-bold text-xs tracking-wide">
              <Sparkles className="w-3.5 h-3.5 mr-2" />
              Business Analyst • Product Thinking • Technical Depth
            </Badge>
          </motion.div>

          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2, duration: 0.8 }}
            className="text-3xl md:text-[60px] font-black tracking-tighter text-[#0e0f0c] mb-8 max-w-5xl leading-[1.05] mx-auto uppercase"
          >
            Bridging Business <br className="hidden md:block" />
            <motion.span
              initial={{ color: "#0e0f0c" }}
              animate={{ color: "#9fe870" }}
              transition={{ delay: 1, duration: 1 }}
              className="text-[#9fe870] drop-shadow-sm"
            >
              & Technical Execution
            </motion.span>
          </motion.h1>

          <motion.p
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.4, duration: 0.8 }}
            className="text-lg md:text-xl text-[#454745] max-w-2xl mb-12 leading-relaxed font-medium"
          >
            I am <span className="text-[#0e0f0c] font-black">Minh Hien Nguyen</span>, a Business Analyst delivering digital products across government transformation, AI systems, and IoT platforms with a strong foundation in software engineering.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: 0.6 }}
            className="flex flex-col sm:flex-row gap-4 items-center justify-center"
          >
            <Button asChild size="lg" className="bg-[#9fe870] hover:bg-[#9fe870]/90 text-[#163300] rounded-full px-10 h-14 font-black text-sm transition-transform hover:scale-105 active:scale-95 shadow-none">
              <Link href="/projects">
                View Portfolio <ArrowRight className="ml-2 w-4 h-4" />
              </Link>
            </Button>

            <Button variant="ghost" size="lg" className="rounded-full h-14 px-8 text-[#0e0f0c] font-bold text-sm hover:bg-[#0e0f0c]/5" asChild>
              <a href="/CV_MinhHienNguyen.pdf" download>
                <FileDown className="mr-2 w-4 h-4" /> Download Resume
              </a>
            </Button>
          </motion.div>
        </div>
      </section>

      {/* 2. STATS SECTION */}
      <section className="container max-w-6xl mx-auto px-6 pt-8">
        <motion.div
          initial="initial"
          whileInView="animate"
          viewport={{ once: true }}
          variants={staggerContainer}
          className="grid grid-cols-2 md:grid-cols-4 gap-px bg-[#0e0f0c]/5 border border-[#0e0f0c]/10 rounded-[32px] overflow-hidden"
        >
          {stats.map((item, idx) => (
            <motion.div
              key={idx}
              variants={fadeInUp}
              className="bg-white p-8 md:p-12 flex flex-col items-center justify-center group hover:bg-[#9fe870]/5 transition-colors relative"
            >
              <div className="mb-2 relative z-10">
                <Counter value={item.value} suffix={item.suffix} />
              </div>
              <span className="text-[10px] md:text-xs font-black text-[#454745] uppercase tracking-[0.2em] text-center mt-2">
                {item.label}
              </span>
            </motion.div>
          ))}
        </motion.div>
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

      {/* 4. BA PROCESS - SOLID GRADIENT LINE */}
      <section className="py-24 container max-w-7xl mx-auto px-6"> {/* Tăng max-w lên 7xl để 6 cột nhìn thoáng hơn */}
        <div className="text-center space-y-4 mb-20">
          <h2 className="text-4xl md:text-5xl font-black text-[#0e0f0c] uppercase tracking-tight">
            Delivery Lifecycle
          </h2>
        </div>

        <div className="relative">
          {/* ĐƯỜNG NỐI: Đã căn chỉnh lại tỷ lệ left/right cho hệ 6 cột */}
          <div className="hidden md:block absolute top-[42px] left-[8%] right-[8%] h-1 bg-gradient-to-r from-transparent via-[#0e0f0c]/20 to-transparent z-0 rounded-full" />

          {/* GRID SYSTEM: Chuyển sang 6 cột cho desktop */}
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-6 gap-6 relative z-10">
            {steps.map((step, index) => {
              const Icon = step.icon;
              return (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  transition={{ delay: index * 0.1 }}
                  className="flex flex-col h-full group"
                >
                  {/* Icon Circle */}
                  <div className="relative mb-6 flex justify-center shrink-0">
                    <div className="w-[84px] h-[84px] rounded-full bg-white border-4 border-white shadow-[0_8px_30px_rgb(0,0,0,0.08)] flex items-center justify-center group-hover:scale-110 group-hover:bg-[#9fe870] transition-all duration-300">
                      <Icon className="w-8 h-8 text-[#0e0f0c]" />
                    </div>
                    <div className="absolute -bottom-2 bg-[#0e0f0c] text-[#9fe870] text-[11px] font-black px-3 py-1 rounded-full border-2 border-white">
                      0{index + 1}
                    </div>
                  </div>

                  {/* Content Card */}
                  <div className="flex-1 flex flex-col p-5 rounded-[24px] bg-[#0e0f0c]/[0.02] border border-[#0e0f0c]/5 hover:bg-white hover:shadow-xl hover:border-transparent transition-all duration-300">
                    <h3 className="font-black text-[#0e0f0c] text-sm lg:text-base mb-3 leading-tight text-center line-clamp-2 min-h-[2.5rem]">
                      {step.title}
                    </h3>
                    <p className="text-xs lg:text-sm text-[#454745] leading-relaxed text-center font-medium">
                      {step.desc}
                    </p>
                  </div>
                </motion.div>
              );
            })}
          </div>
        </div>
      </section>

{/* 5. CORE COMPETENCIES */}
      <section className="relative py-24 bg-[#0e0f0c] rounded-[40px] mx-4 md:mx-6 mb-24 overflow-hidden">
        <div className="absolute top-0 right-0 w-[600px] h-[600px] bg-[#9fe870]/10 blur-[150px] rounded-full pointer-events-none" />

        <div className="container max-w-6xl mx-auto px-6 space-y-16 relative z-10">
          <div className="text-center space-y-4 max-w-3xl mx-auto">
            <h2 className="text-4xl md:text-5xl font-black text-white uppercase tracking-tight">
              Value Delivered
            </h2>
            <p className="text-[#868685] leading-relaxed font-medium text-lg">
              Bridging the gap between international clients and engineering teams by combining structured Business Analysis with a solid Software Engineering background.
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-6">
            {[
              {
                title: "Requirements & Modeling",
                desc: "Led elicitation across 5+ stakeholder groups in GovTech. Expert in reducing development clarification cycles by modeling end-to-end BPMN processes, 6-actor Use Cases, and 45+ wireframes.",
                icon: FileSearch,
              },
              {
                title: "Technical & AI Product Edge",
                desc: "Leveraged Software Engineering depth to design and implement NLP pipelines (Hugging Face) and Sentiment Analysis (86.19% accuracy), effectively translating complex AI logic into business value.",
                icon: Brain,
              },
              {
                title: "Agile Leadership & Backlog",
                desc: "Acted as Product Leader for cross-functional teams. Owned the full SDLC, managed 20+ user stories with strict acceptance criteria, and maintained roadmap milestones on schedule.",
                icon: GitBranch,
              },
            ].map((item, idx) => {
              const Icon = item.icon;
              return (
                <motion.div
                  key={idx}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  transition={{ delay: idx * 0.1 }}
                  viewport={{ once: true }}
                  className="group relative p-8 rounded-[24px] bg-white/5 border border-white/10 hover:bg-white/10 transition-all duration-300 flex flex-col h-full"
                >
                  <div className="w-14 h-14 rounded-full bg-[#9fe870] flex items-center justify-center mb-6 shrink-0 transition-transform duration-300 group-hover:scale-110">
                    <Icon className="w-6 h-6 text-[#163300]" />
                  </div>
                  <h3 className="font-black text-white text-xl mb-3">
                    {item.title}
                  </h3>
                  <p className="text-sm text-[#868685] leading-relaxed font-medium flex-1">
                    {item.desc}
                  </p>
                </motion.div>
              );
            })}
          </div>
        </div>
      </section>

      {/* 6. CTA SECTION */}
      <motion.section
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        className="relative mx-4 md:mx-6 mb-24 overflow-hidden"
      >
        <div className="rounded-[40px] bg-[#9fe870] p-12 md:p-24 text-center flex flex-col items-center justify-center">
          <h2 className="text-4xl md:text-6xl font-black text-[#163300] mb-6 leading-[1.1] uppercase tracking-tighter max-w-4xl">
            Let&apos;s Bridge the Gap <br /> From Vision to Delivery
          </h2>
          
          <p className="text-[#163300]/80 text-base md:text-xl mb-10 max-w-3xl font-semibold leading-relaxed">
            Looking for a Technical BA to streamline your product development? 
            <br />
            Let&apos;s connect to translate your complex business needs into high-impact digital solutions.
          </p>

          <motion.div whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }}>
            <Button asChild size="lg" className="bg-[#0e0f0c] hover:bg-[#2a2b2a] text-white font-black rounded-full px-12 h-16 text-lg shadow-xl transition-colors duration-300">
              <Link href="/contact">Let&apos;s Talk</Link>
            </Button>
          </motion.div>
        </div>
      </motion.section>
    </div>
  );
}