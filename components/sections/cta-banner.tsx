"use client";

import * as React from "react";
import { ArrowRightIcon } from "@phosphor-icons/react";

export interface CtaBannerProps {
  id?: string;
  eyebrow?: string;
  title?: string;
  text?: string;
  primary?: { label: string; href: string };
  secondary?: { label: string; href: string };
}

export default function CtaBanner({
  id = "register",
  eyebrow = "[EVENT DATES] · [US CITY], [STATE]",
  title = "Join us at the Atlas Global Healthcare Summit.",
  text = "Register to attend in person or online, or submit your research for presentation.",
  // Tickets section is hidden for now, so the default primary action goes to the contact form (Registration topic).
  primary = { label: "Register now", href: "/contact?topic=Registration" },
  secondary = { label: "View agenda", href: "#agenda" },
}: CtaBannerProps) {
  return (
    <section id={id} className="w-full py-12 md:py-16">
      <div className="container mx-auto px-4">
        {/* Solid cobalt card, white text */}
        <div className="bg-primary px-6 py-14 text-center text-primary-foreground sm:px-12 md:py-20">

          {/* Centered: eyebrow, heading, text, then buttons, as one balanced block */}
          <div className="mx-auto flex max-w-3xl flex-col items-center">
            <div>
              <p className="flex items-center justify-center gap-2 font-mono text-xs font-semibold uppercase tracking-widest text-white">
                <span aria-hidden className="h-1.5 w-1.5 rounded-full bg-white" />
                {eyebrow}
              </p>
              <h2 className="mt-4 text-balance text-[1.75rem] font-semibold leading-[1.15] tracking-tight sm:text-4xl md:text-[2.6rem]">{title}</h2>
              <p className="mx-auto mt-4 max-w-xl text-base leading-relaxed text-white sm:text-lg">{text}</p>
            </div>

            <div className="mt-9 flex w-full flex-col justify-center gap-3 sm:w-auto sm:flex-row">
              <a
                href={primary.href}
                className="atlas-btn atlas-btn--light inline-flex"
              >
                {primary.label}
                <ArrowRightIcon weight="bold" size={16} />
              </a>
              <a
                href={secondary.href}
                className="atlas-btn atlas-btn--ghost inline-flex"
              >
                {secondary.label}
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
