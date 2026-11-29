// SAMPLE DATA: these are placeholder reviews with fictional names. They are NOT from real attendees.
// Replace them with real, permissioned quotes before launch.

export interface Review {
  name: string;
  username: string;
  body: string;
  /** Optional photo URL. Without one, an initials avatar is shown. */
  profile?: string;
}

export const REVIEWS: Review[] = [
  {
    name: "Aarav Mehta",
    username: "Resident Doctor, Internal Medicine, Sample General Hospital",
    body: "“The talks were specific. Speakers showed the audit data, what went wrong when they changed the pathway and how they fixed it, which is exactly what our unit needed.”",
  },
  {
    name: "Nisha Rao",
    username: "Staff Nurse, Critical Care, Sample District Hospital",
    body: "“The skills sessions were the highlight. Small groups, real cases, and I went back to the ward with a checklist we started using that week.”",
  },
  {
    name: "Rohan Iyer",
    username: "Epidemiologist, Sample State Health Department",
    body: "“I met more useful collaborators in the evening sessions than at any other meeting this year.”",
  },
  {
    name: "Priya Nair",
    username: "Midwife, Sample Maternity Unit",
    body: "“The Nursing & Midwifery track was written for people who actually work on the floor. The recordings let colleagues on shift catch up on what they missed.”",
  },
  {
    name: "Karthik Reddy",
    username: "Clinical Pharmacist, Sample Teaching Hospital",
    body: "“Practical, honest and well run. Less hype, more evidence.”",
  },
  {
    name: "Ananya Das",
    username: "Clinical Researcher, Sample Medical Research Institute",
    body: "“Good mix of bedside, community and laboratory work. The corridor conversations alone were worth the trip.”",
  },
  {
    name: "Vikram Shah",
    username: "Public Health Officer, Sample City Health Office",
    body: "“The Public Health & Epidemiology track gave us a clearer view of what it takes to roll out a programme beyond the pilot. We are sending more of the team next year.”",
  },
  {
    name: "Meera Krishnan",
    username: "Health Data Analyst, Sample Digital Health Unit",
    body: "“The Digital Health & Data track was candid about what failed as well as what worked. We have already changed how we validate data before it reaches a clinical dashboard.”",
  },
  {
    name: "Imran Qureshi",
    username: "Quality Improvement Lead, Sample Hospital Trust",
    body: "“Well organised from check-in to the last session. Our audit poster got more useful questions in an hour than in a year of departmental meetings.”",
  },
];
