"use client";

import * as React from "react";
import { clsx } from "clsx";
import { motion } from "framer-motion";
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
    title: "Clinical Medicine",
    description:
      "Case-based talks from the wards and clinics: diagnosis, treatment and follow-up, where guidelines fitted real patients and where they did not.",
    audience: "Doctors, consultants, residents and specialist clinicians",
    icon: StethoscopeIcon,
    colSpan: "sm:col-span-1 lg:col-span-2",
  },
  {
    id: "nursing-midwifery",
    eyebrow: "Care at the Bedside",
    title: "Nursing & Midwifery",
    description:
      "Nurse- and midwife-led care, safe staffing, maternity and discharge practice: what the evidence showed and how teams changed the way they work.",
    audience: "Nurses, midwives, nurse researchers and ward and unit leads",
    icon: FirstAidKitIcon,
    colSpan: "sm:col-span-1 lg:col-span-2",
  },
  {
    id: "public-health",
    eyebrow: "Populations & Prevention",
    title: "Public Health & Epidemiology",
    description:
      "Surveillance, screening, outbreaks and prevention: study design in the community, messy population data and programmes that did or did not reach people.",
    audience: "Epidemiologists, public-health officers, programme managers, community health teams",
    icon: ChartLineIcon,
    colSpan: "sm:col-span-1 lg:col-span-2",
  },
  {
    id: "biomedical-research",
    eyebrow: "Lab to Clinic",
    title: "Biomedical Research",
    description:
      "Translational and laboratory work: biomarkers, assays, reagent validation and trial protocols, with a focus on results that replicate.",
    audience: "Biomedical scientists, lab leads, trialists, postdocs and PhD researchers",
    icon: MicroscopeIcon,
    colSpan: "sm:col-span-1 lg:col-span-3",
  },
  {
    id: "digital-health",
    eyebrow: "Records, Tools & Data",
    title: "Digital Health & Data",
    description:
      "Electronic records, telehealth, clinical decision support and prediction models: how they were evaluated, who they helped and who they missed.",
    audience: "Clinical informaticians, health data analysts, digital-health leads, statisticians",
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
    <motion.div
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
    </motion.div>
  );
}

export default function FUIBentoGridDark({
  id = "tracks",
  className = "",
  sectionTitle = "Tracks",
  sectionSubtitle = "Five tracks for people delivering and studying care: on the wards, in the community, in the lab and on the data.",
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
