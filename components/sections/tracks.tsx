"use client";

import * as React from "react";
import { clsx } from "clsx";
import { m } from "motion/react";
import {
  StethoscopeIcon,
  FirstAidKitIcon,
  ChartLineIcon,
  MicroscopeIcon,
  DevicesIcon,
  UsersThreeIcon,
  type IconProps,
} from "@phosphor-icons/react";

type TrackIcon = React.ComponentType<IconProps>;

export interface BentoTrackItem {
  id?: string;
  eyebrow: string;
  title: string;
  description: string;
  audience?: string;
  icon?: TrackIcon;
  colSpan?: string;
}

export interface FUIBentoGridDarkProps {
  id?: string;
  className?: string;
  sectionTitle?: string;
  sectionSubtitle?: string;
  tracks?: BentoTrackItem[];
}

const DEFAULT_TRACKS: BentoTrackItem[] = [
  {
    id: "clinical-medicine",
    eyebrow: "Diagnosis & Treatment",
    title: "Clinical Medicine & Specialty Care",
    description:
      "Evidence-based diagnosis, treatment and follow-up across medical and surgical specialties, rehabilitation and physical therapy, with case-based sessions on applying guidelines to real patients.",
    audience: "Physicians, specialists, residents, physical therapists and allied health professionals",
    icon: StethoscopeIcon,
    colSpan: "sm:col-span-1 lg:col-span-2",
  },
  {
    id: "nursing-midwifery",
    eyebrow: "Patient-Centered Care",
    title: "Nursing & Advanced Practice",
    description:
      "Nurse-led care models, advanced practice, patient safety, staffing and care transitions: what the evidence shows and how teams put it into practice.",
    audience: "Registered nurses, nurse practitioners, CRNAs, nurse scientists and nurse educators",
    icon: FirstAidKitIcon,
    colSpan: "sm:col-span-1 lg:col-span-2",
  },
  {
    id: "public-health",
    eyebrow: "Populations & Prevention",
    title: "Public Health & Population Health",
    description:
      "Prevention, screening, surveillance, health equity and community health programs, from study design to population-level outcomes.",
    audience: "Epidemiologists, public health professionals, program managers and community health leaders",
    icon: ChartLineIcon,
    colSpan: "sm:col-span-1 lg:col-span-2",
  },
  {
    id: "biomedical-research",
    eyebrow: "Bench to Bedside",
    title: "Biomedical & Translational Research",
    description:
      "Laboratory and translational science, biomarkers, clinical trials and research methods, with a focus on rigor, reproducibility and clinical impact.",
    audience: "Biomedical scientists, clinical investigators, trialists, postdocs and graduate researchers",
    icon: MicroscopeIcon,
    colSpan: "sm:col-span-1 lg:col-span-3",
  },
  {
    id: "digital-health",
    eyebrow: "Data, AI & Technology",
    title: "Digital Health, AI & Healthcare Technology",
    description:
      "Artificial intelligence, EHRs, telehealth, clinical decision support and medical devices: how they are evaluated, implemented and governed in real care settings.",
    audience: "Clinical informaticists, data scientists, health IT leaders and digital-health innovators",
    icon: DevicesIcon,
    colSpan: "sm:col-span-2 lg:col-span-3",
  },
];

export function BentoCard({
  className = "",
  index,
  eyebrow,
  title,
  description,
  audience,
  icon: Icon,
}: {
  className?: string;
  index: number;
  eyebrow: React.ReactNode;
  title: React.ReactNode;
  description: React.ReactNode;
  audience?: React.ReactNode;
  icon?: TrackIcon;
}) {
  return (
    <m.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-40px" }}
      transition={{ duration: 0.5, delay: index * 0.08 }}
      className={clsx(
        className,
        "group relative flex flex-col justify-between p-6 sm:p-7",
        "bg-card text-card-foreground border border-border shadow-[var(--shadow-subtle)]",
        "transition-all duration-300 hover:border-primary/50 hover:shadow-[var(--shadow-hover)]"
      )}
    >
      <div>
        <div className="flex items-start justify-between">
          <div className="flex h-12 w-12 items-center justify-center bg-tertiary/10 text-tertiary-strong transition-colors duration-300 group-hover:bg-tertiary-strong group-hover:text-white">
            {Icon && <Icon weight="duotone" size={28} />}
          </div>
          <span className="text-sm font-medium text-muted-foreground">
            {String(index + 1).padStart(2, "0")}
          </span>
        </div>

        <p className="atlas-eyebrow mt-5 font-mono text-[12px] font-semibold uppercase tracking-widest text-tertiary-ink">
          {eyebrow}
        </p>

        <h3 className="mt-1.5 text-xl sm:text-2xl font-bold tracking-tight text-foreground">
          {title}
        </h3>

        <p className="mt-3 text-sm leading-relaxed text-muted-foreground">
          {description}
        </p>
      </div>

      {audience && (
        <div className="mt-5 flex items-start gap-2 border-t border-border pt-4 font-mono text-xs text-foreground">
          <UsersThreeIcon weight="duotone" size={18} className="shrink-0 text-tertiary-strong" />
          <span>{audience}</span>
        </div>
      )}
    </m.div>
  );
}

export default function FUIBentoGridDark({
  id = "tracks",
  className = "",
  sectionTitle = "Conference tracks",
  sectionSubtitle = "Five scientific tracks spanning clinical practice, nursing, population health, translational research and healthcare technology.",
  tracks = DEFAULT_TRACKS,
}: FUIBentoGridDarkProps) {
  return (
    <section id={id} className={clsx("w-full py-12 md:py-16", className)}>
      <div className="container mx-auto px-4">
        {/* Header, centered like the hero */}
        <div className="mx-auto max-w-3xl text-center">
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold tracking-tight text-foreground">
            {sectionTitle}
          </h2>
          <p className="mt-4 text-base sm:text-lg leading-relaxed text-balance text-muted-foreground">
            {sectionSubtitle}
          </p>
        </div>

        {/* 3 + 2 grid, fits within one screen on desktop */}
        <div className="-mx-4 mt-10 flex snap-x snap-mandatory gap-3 overflow-x-auto px-4 pb-4 [scrollbar-width:none] sm:mx-0 sm:grid sm:grid-cols-2 sm:gap-5 sm:overflow-visible sm:px-0 sm:pb-0 lg:grid-cols-6 [&::-webkit-scrollbar]:hidden">
          {tracks.map((track, i) => (
            <BentoCard
              key={track.title}
              index={i}
              eyebrow={track.eyebrow}
              title={track.title}
              description={track.description}
              audience={track.audience}
              icon={track.icon}
              className={clsx("w-[85%] shrink-0 snap-center sm:w-auto sm:shrink", track.colSpan)}
            />
          ))}
        </div>
      </div>
    </section>
  );
}
