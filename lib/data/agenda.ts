// SAMPLE DATA: replace with the real program before launch.
// Every session below is a placeholder. Speakers, rooms and times are not confirmed.
// Times are stored as 24h "HH:MM" in the host city's local time; the agenda shows them as 12-hour US times.
// Track IDs are kept stable (they are stored in Sanity); only the labels changed.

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
  date: string; // e.g. "Wed, [Month Day]" once dates are confirmed
  sessions: Session[];
}

export const TRACK_LABELS: Record<TrackId, string> = {
  "clinical-medicine": "Clinical Medicine & Specialty Care",
  "nursing-midwifery": "Nursing & Advanced Practice",
  "public-health": "Public & Population Health",
  "biomedical-research": "Biomedical & Translational Research",
  "digital-health": "Digital Health, AI & Technology",
};

const TBA = "Speaker to be announced";

export const AGENDA: AgendaDay[] = [
  {
    id: "day-1",
    label: "Day 1",
    date: "[DAY 1 DATE]",
    sessions: [
      { time: "08:00", duration: 60, title: "Registration, continental breakfast and exhibit hall opening", kind: "break" },
      { time: "09:00", duration: 45, title: "Welcome address and opening keynote: translating research into better patient outcomes", kind: "keynote", speaker: TBA, room: "General Session Hall" },
      { time: "10:00", duration: 40, title: "Biomarker validation in translational research: what holds up from bench to bedside", kind: "talk", track: "biomedical-research", speaker: TBA, room: "Ballroom A" },
      { time: "10:00", duration: 40, title: "Nurse-led transitional care and 30-day readmissions: evidence from practice", kind: "talk", track: "nursing-midwifery", speaker: TBA, room: "Ballroom B" },
      { time: "11:00", duration: 40, title: "Early recognition of sepsis in the emergency department: a case-based review", kind: "talk", track: "clinical-medicine", speaker: TBA, room: "Ballroom C" },
      { time: "12:00", duration: 75, title: "Networking lunch, poster presentations and exhibitor showcase", kind: "break" },
      { time: "13:15", duration: 90, title: "Clinical workshop: designing community health needs assessments", kind: "workshop", track: "public-health", speaker: TBA, room: "Workshop Room 1" },
      { time: "13:15", duration: 40, title: "Clinical decision support in the EHR: reducing alert fatigue", kind: "talk", track: "digital-health", speaker: TBA, room: "Ballroom A" },
      { time: "15:30", duration: 50, title: "Panel discussion: negative trials, publication bias and what clinicians should know", kind: "panel", speaker: "Moderator to be announced", room: "General Session Hall" },
      { time: "17:00", duration: 90, title: "Welcome reception in the exhibit hall", kind: "break" },
    ],
  },
  {
    id: "day-2",
    label: "Day 2",
    date: "[DAY 2 DATE]",
    sessions: [
      { time: "08:30", duration: 45, title: "Keynote: antimicrobial stewardship and resistance surveillance in US health systems", kind: "keynote", speaker: TBA, room: "General Session Hall" },
      { time: "09:30", duration: 40, title: "Reproducibility in preclinical research: the checks most papers skip", kind: "talk", track: "biomedical-research", speaker: TBA, room: "Ballroom A" },
      { time: "09:30", duration: 40, title: "Heart failure management: applying guideline-directed medical therapy in real patients", kind: "talk", track: "clinical-medicine", speaker: TBA, room: "Ballroom C" },
      { time: "10:30", duration: 40, title: "Oral abstract session: population health research and health equity", kind: "talk", track: "public-health", speaker: "Selected abstract presenters", room: "Ballroom B" },
      { time: "11:30", duration: 75, title: "Lunch, poster presentations and exhibitor showcase", kind: "break" },
      { time: "12:45", duration: 90, title: "Research methods workshop: writing a reproducible study protocol", kind: "workshop", track: "biomedical-research", speaker: TBA, room: "Workshop Room 1" },
      { time: "12:45", duration: 40, title: "Evaluating AI models in clinical care: validation, bias and calibration", kind: "talk", track: "digital-health", speaker: TBA, room: "Ballroom A" },
      { time: "14:30", duration: 60, title: "Clinical workshop: evidence-based rehabilitation and physical therapy interventions", kind: "workshop", track: "clinical-medicine", speaker: TBA, room: "Workshop Room 2" },
      { time: "15:45", duration: 50, title: "Panel discussion: advanced practice providers and the future of team-based care", kind: "panel", track: "nursing-midwifery", speaker: "Moderator to be announced", room: "General Session Hall" },
    ],
  },
  {
    id: "day-3",
    label: "Day 3",
    date: "[DAY 3 DATE]",
    sessions: [
      { time: "08:30", duration: 40, title: "Climate, extreme heat and health: using local data for emergency preparedness", kind: "talk", track: "public-health", speaker: TBA, room: "Ballroom A" },
      { time: "08:30", duration: 40, title: "Pediatric asthma: outcomes of a shared care pathway", kind: "talk", track: "clinical-medicine", speaker: TBA, room: "Ballroom C" },
      { time: "09:30", duration: 40, title: "Telehealth follow-up: access, equity and patient outcomes", kind: "talk", track: "digital-health", speaker: TBA, room: "Ballroom B" },
      { time: "10:30", duration: 60, title: "Fireside conversation: building a clinical research career alongside patient care", kind: "panel", speaker: "Moderator to be announced", room: "General Session Hall" },
      { time: "11:45", duration: 60, title: "Lunch and final poster session", kind: "break" },
      { time: "13:00", duration: 45, title: "Closing keynote, presentation awards and closing remarks", kind: "keynote", speaker: TBA, room: "General Session Hall" },
    ],
  },
];
