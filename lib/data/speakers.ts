// PLACEHOLDER SPEAKERS: replace with the confirmed lineup before launch.
// Do not add real names, affiliations or credentials until each speaker has confirmed.
// Add a photo by placing an image in /public/speakers and setting `photo`, e.g. "/speakers/jane-doe.jpg".
// Stock portraits (Unsplash) are stand-ins, NOT the real speakers; replace with real photos.

import type { TrackId } from "@/lib/data/agenda";

export interface Speaker {
  name: string;
  role: string;
  company: string;
  track?: TrackId;
  photo?: string;
  keynote?: boolean;
  linkedin?: string;
  x?: string;
}

const TBA = "[SPEAKER NAME]";
const img = (id: string) => `https://images.unsplash.com/photo-${id}?w=600&q=80&fit=crop&crop=faces`;

export const SPEAKERS: Speaker[] = [
  { name: TBA, role: "Keynote speaker", company: "[INSTITUTION]", linkedin: "#", x: "#", keynote: true, photo: img("1507003211169-0a1dd7228f2d") },
  { name: TBA, role: "Keynote speaker", company: "[INSTITUTION]", linkedin: "#", x: "#", keynote: true, photo: img("1494790108377-be9c29b29330") },
  { name: TBA, role: "Physician, specialty care", company: "[ACADEMIC MEDICAL CENTER]", linkedin: "#", x: "#", track: "clinical-medicine", photo: img("1500648767791-00dcc994a43e") },
  { name: TBA, role: "Nurse scientist / advanced practice provider", company: "[INSTITUTION]", linkedin: "#", x: "#", track: "nursing-midwifery", photo: img("1438761681033-6461ffad8d80") },
  { name: TBA, role: "Professor of public health", company: "[UNIVERSITY]", linkedin: "#", x: "#", track: "public-health", photo: img("1472099645785-5658abf4ff4e") },
  { name: TBA, role: "Principal investigator, translational research", company: "[RESEARCH INSTITUTE]", linkedin: "#", x: "#", track: "biomedical-research", photo: img("1544005313-94ddf0286df2") },
  { name: TBA, role: "Clinical informatics / health AI lead", company: "[HEALTH SYSTEM]", linkedin: "#", x: "#", track: "digital-health", photo: img("1519085360753-af0119f7cbe7") },
  { name: TBA, role: "Physical therapist and rehabilitation researcher", company: "[UNIVERSITY]", linkedin: "#", x: "#", track: "clinical-medicine", photo: img("1580489944761-15a19d654956") },
];
