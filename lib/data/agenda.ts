// SAMPLE DATA: replace with the real program before launch.
// Every session below is a placeholder. Speaker names, rooms and times are not confirmed.

export type TrackId =
  | "clinical-medicine"
  | "nursing-midwifery"
  | "public-health"
  | "biomedical-research"
  | "digital-health";

export type SessionKind = "keynote" | "talk" | "workshop" | "panel" | "break";

export interface Session {
  time: string; // 24h start time, e.g. "09:30"
  duration: number; // minutes
  title: string;
  kind: SessionKind;
  track?: TrackId; // omit for keynotes and breaks
  speaker?: string;
  role?: string;
  room?: string;
}

export interface AgendaDay {
  id: string;
  label: string; // "Day 1"
  date: string; // "Wed, Nov 18"
  sessions: Session[];
}

export const TRACK_LABELS: Record<TrackId, string> = {
  "clinical-medicine": "Clinical Medicine",
  "nursing-midwifery": "Nursing & Midwifery",
  "public-health": "Public Health & Epidemiology",
  "biomedical-research": "Biomedical Research",
  "digital-health": "Digital Health & Data",
};

export const AGENDA: AgendaDay[] = [
  {
    id: "day-1",
    label: "Day 1",
    date: "Wed, Nov 18",
    sessions: [
      { time: "08:30", duration: 60, title: "Registration and coffee", kind: "break" },
      { time: "09:30", duration: 45, title: "Opening keynote, grand rounds style: twenty years of maternal health records and what they changed", kind: "keynote", speaker: "Speaker to be announced", room: "Main Hall" },
      { time: "10:30", duration: 40, title: "Biomarker studies on a small lab budget: what held up in validation", kind: "talk", track: "biomedical-research", speaker: "Speaker to be announced", room: "Hall A" },
      { time: "10:30", duration: 40, title: "Nurse-led discharge planning after five years: what the readmission data shows", kind: "talk", track: "nursing-midwifery", speaker: "Speaker to be announced", room: "Hall B" },
      { time: "11:30", duration: 40, title: "Recognising sepsis in the emergency department: a case-based review", kind: "talk", track: "clinical-medicine", speaker: "Speaker to be announced", room: "Hall C" },
      { time: "12:15", duration: 75, title: "Lunch and poster session", kind: "break" },
      { time: "13:30", duration: 90, title: "Workshop: designing a community screening survey people will actually answer", kind: "workshop", track: "public-health", speaker: "Speaker to be announced", room: "Studio 1" },
      { time: "13:30", duration: 40, title: "Early warning scores in the electronic record: alert fatigue and what we changed", kind: "talk", track: "digital-health", speaker: "Speaker to be announced", room: "Hall A" },
      { time: "16:00", duration: 50, title: "Panel: trials that did not change practice, and what we published anyway", kind: "panel", speaker: "Moderator to be announced", room: "Main Hall" },
    ],
  },
  {
    id: "day-2",
    label: "Day 2",
    date: "Thu, Nov 19",
    sessions: [
      { time: "09:00", duration: 45, title: "Keynote: what a decade of antimicrobial resistance surveillance has taught us", kind: "keynote", speaker: "Speaker to be announced", room: "Main Hall" },
      { time: "10:00", duration: 40, title: "Antibody validation: the checks most translational papers skip", kind: "talk", track: "biomedical-research", speaker: "Speaker to be announced", room: "Hall A" },
      { time: "10:00", duration: 40, title: "Heart failure in clinic: where the guidelines and real patients part ways", kind: "talk", track: "clinical-medicine", speaker: "Speaker to be announced", room: "Hall C" },
      { time: "11:00", duration: 40, title: "Case study: ten years of dengue surveillance in the Deccan", kind: "talk", track: "public-health", speaker: "Speaker to be announced", room: "Hall B" },
      { time: "12:00", duration: 75, title: "Lunch and poster session", kind: "break" },
      { time: "13:30", duration: 90, title: "Workshop: writing lab and study protocols another team can follow", kind: "workshop", track: "biomedical-research", speaker: "Speaker to be announced", room: "Studio 1" },
      { time: "13:30", duration: 40, title: "Reading a clinical prediction model: validation, calibration and honest statistics", kind: "talk", track: "digital-health", speaker: "Speaker to be announced", room: "Hall A" },
      { time: "15:45", duration: 50, title: "Panel: midwife-led care, clinical guidelines and who gets a say in them", kind: "panel", track: "nursing-midwifery", speaker: "Moderator to be announced", room: "Main Hall" },
    ],
  },
  {
    id: "day-3",
    label: "Day 3",
    date: "Fri, Nov 20",
    sessions: [
      { time: "09:30", duration: 40, title: "Heat and health: using local data to plan for hot-weather admissions", kind: "talk", track: "public-health", speaker: "Speaker to be announced", room: "Hall A" },
      { time: "09:30", duration: 40, title: "Paediatric asthma: what a shared care pathway changed in practice", kind: "talk", track: "clinical-medicine", speaker: "Speaker to be announced", room: "Hall C" },
      { time: "10:30", duration: 40, title: "Telehealth follow-up after two years: who it worked for and who it missed", kind: "talk", track: "digital-health", speaker: "Speaker to be announced", room: "Hall B" },
      { time: "11:30", duration: 60, title: "Fireside: doing clinical research alongside a full clinical workload", kind: "panel", speaker: "Moderator to be announced", room: "Main Hall" },
      { time: "12:45", duration: 60, title: "Lunch and poster session", kind: "break" },
      { time: "14:00", duration: 45, title: "Closing keynote and announcements", kind: "keynote", speaker: "Speaker to be announced", room: "Main Hall" },
    ],
  },
];
