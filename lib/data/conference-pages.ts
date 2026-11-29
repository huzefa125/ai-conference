// Content for the individual conference pages at /conferences/[slug].
// Source: 02-conference-pages-1-to-13.md and 03-conference-pages-14-to-25.md (one entry per "## N." block).
//
// The markdown uses placeholders ([BRAND], [YEAR], [DATES], [CITY], [XX]). They are NOT published as-is:
// dates and city show "To be announced" until set below, and placeholder counts are reworded.

export interface ConferenceSession {
  title: string;
  text: string;
}

export interface ConferencePage {
  slug: string;
  /** Full conference name, e.g. "Global Summit on Nursing Science & Practice". */
  name: string;
  /** Short label for breadcrumbs and buttons, e.g. "Nursing Science". */
  shortName: string;
  /** Field, shown as the eyebrow, e.g. "Nursing". */
  field: string;
  /** Hero line from the markdown ("**Hero:**"). */
  tagline: string;
  /** Leave empty until confirmed: the page shows "To be announced". */
  dates: string;
  city: string;
  format: string;
  /** "concluded" shows the page as a past edition (recap, no registration); default is upcoming. */
  status?: "upcoming" | "concluded";
  image: string;
  seo: { title: string; description: string; keywords: string[] };
  about: string;
  whyAttend: string[];
  whoShouldAttend: string[];
  sessions: ConferenceSession[];
}

export const CONFERENCE_PAGES: ConferencePage[] = [
  {
    slug: "nursing-science-practice",
    name: "Global Summit on Nursing Science & Practice",
    shortName: "Nursing Science",
    field: "Nursing",
    tagline: "Evidence at the Bedside: Advancing Nursing Science for Safer, Smarter Care",
    dates: "",
    city: "",
    format: "Hybrid: in person and online",
    image: "/images/lecture.jpg",
    seo: {
      title: "Nursing Science Conference | Hybrid Event | Atlas Conferences & Events",
      description:
        "Join nurses, educators, and researchers at the Global Summit on Nursing Science & Practice. Present research, earn certificates, and network worldwide.",
      keywords: ["nursing conference", "nursing science conference", "nursing practice", "nurse educators conference", "CE nursing event"],
    },
    about:
      "Nurses are the largest group of healthcare professionals, and their decisions shape patient outcomes every hour of every day. The Global Summit on Nursing Science & Practice brings together clinical nurses, nurse scientists, educators, and leaders to share research that is changing how care is delivered. Over three days, delegates will explore new evidence on patient safety, digital health, workforce wellbeing, and specialty practice through keynotes, oral and poster sessions, and hands-on workshops. Whether you lead a unit, teach in a classroom, or are just starting your research career, you will leave with ideas you can apply the following Monday.",
    whyAttend: [
      "Present your research to an international nursing audience and get published in the abstract book",
      "Learn practical, evidence-based interventions from frontline experts",
      // Markdown: "across [XX]+ countries" — reworded until the real figure is known.
      "Build collaborations with nursing faculties and hospitals from around the world",
      "Get a certificate of participation that documents your contact hours",
      "Join the Young Nurse Researcher Forum and compete for the Best Poster award",
    ],
    whoShouldAttend: [
      "Registered nurses",
      "Nurse practitioners",
      "Clinical nurse specialists",
      "Nurse educators and deans",
      "Nurse managers and CNOs",
      "Nursing students",
      "Midwives",
      "Public health nurses",
      "Healthcare quality officers",
    ],
    sessions: [
      { title: "Evidence-Based Nursing Practice", text: "Turning research into protocols, guidelines, and bedside decisions." },
      { title: "Patient Safety & Quality Improvement", text: "Falls, pressure injuries, medication errors, and the culture of safety." },
      { title: "Critical Care & Emergency Nursing", text: "ICU care, triage, resuscitation, and rapid response systems." },
      { title: "Nursing Informatics & Digital Health", text: "EHR optimization, telehealth, AI decision support, and wearables." },
      { title: "Nursing Leadership & Management", text: "Staffing models, magnet culture, and transformational leadership." },
      { title: "Oncology & Palliative Nursing", text: "Symptom management, survivorship, and end-of-life care." },
      { title: "Pediatric & Neonatal Nursing", text: "Family-centered care from NICU to adolescence." },
      { title: "Mental Health & Psychiatric Nursing", text: "Therapeutic communication, de-escalation, and recovery models." },
      { title: "Gerontological Nursing", text: "Frailty, dementia care, and aging in place." },
      { title: "Community & Public Health Nursing", text: "Home care, school nursing, and population health." },
      { title: "Nurse Workforce Wellbeing", text: "Burnout, resilience, retention, and safe staffing." },
      { title: "Advanced Practice Nursing", text: "Scope of practice, prescribing, and APRN-led clinics." },
      { title: "Infection Prevention & Control", text: "Hand hygiene, AMR stewardship, and outbreak response." },
      { title: "Wound Care & Tissue Viability", text: "Chronic wounds, dressings, and new therapies." },
    ],
  },
  // 2. International Conference on Nursing Research & Education
  {
    slug: "nursing-research-education",
    name: "International Conference on Nursing Research & Education",
    shortName: "Nursing Research & Education",
    field: "Nursing",
    tagline: "Teach. Investigate. Transform. Building the Next Generation of Nursing Knowledge",
    dates: "",
    city: "",
    format: "Hybrid: in person and online",
    image: "/images/hall.jpg",
    seo: {
      title: "Nursing Research & Education Conference | Atlas Conferences & Events",
      description: "A global meeting for nurse researchers and educators. Share studies on simulation, curriculum, and evidence-based practice. Join in person or online.",
      keywords: ["nursing research conference","nursing education conference","simulation nursing","nurse educator conference"],
    },
    about: "Strong nursing practice rests on strong research and strong education. This conference is for the people who produce the evidence and the people who prepare the workforce to use it. Sessions cover research methods, simulation pedagogy, competency-based curricula, doctoral education, and closing the research-to-practice gap. Delegates will hear from journal editors on getting published, from deans on building research capacity, and from early-career investigators presenting their first studies.",
    whyAttend: ["Learn current qualitative, quantitative, and mixed-methods approaches in nursing research","Find out what works in simulation, virtual reality, and competency-based education","Meet journal editors and grant reviewers in dedicated \"Meet the Editor\" sessions","Present your PhD or DNP project to an international panel","Connect with nursing schools for faculty exchange and joint research"],
    whoShouldAttend: ["Nurse researchers","Academic faculty","Deans and program directors","Clinical educators","PhD/DNP/MSN students","Simulation coordinators","Nursing journal editors","Education technology providers"],
    sessions: [
      { title: "Research Methodologies in Nursing", text: "" },
      { title: "Simulation & Virtual Reality in Nursing Education", text: "" },
      { title: "Curriculum Design & Competency-Based Education", text: "" },
      { title: "Doctoral Education: PhD vs DNP Pathways", text: "" },
      { title: "Implementation Science & Knowledge Translation", text: "" },
      { title: "Clinical Teaching & Preceptorship", text: "" },
      { title: "Nursing Ethics & Research Integrity", text: "" },
      { title: "Global & Transcultural Nursing Education", text: "" },
      { title: "Online & Blended Learning in Nursing", text: "" },
      { title: "Faculty Development & Academic Leadership", text: "" },
      { title: "Student Wellbeing & Retention", text: "" },
      { title: "Systematic Reviews & Meta-Analysis in Nursing", text: "" },
      { title: "Writing for Publication & Grant Funding", text: "" },
    ],
  },
  // 3. World Congress on Midwifery & Maternal Health
  {
    slug: "midwifery-maternal-health",
    name: "World Congress on Midwifery & Maternal Health",
    shortName: "Midwifery & Maternal Health",
    field: "Midwifery",
    tagline: "Every Birth Matters: Advancing Safe, Respectful Maternity Care Worldwide",
    dates: "",
    city: "",
    format: "Hybrid: in person and online",
    image: "/images/panel.jpg",
    seo: {
      title: "Midwifery & Maternal Health Congress | Hybrid Event | Atlas Conferences & Events",
      description: "Midwives, obstetricians, and maternal health experts meet to advance safe, respectful maternity care. Submit abstracts now.",
      keywords: ["midwifery conference","maternal health conference","obstetrics nursing event","safe motherhood"],
    },
    about: "Most maternal and newborn deaths are preventable. Midwives are central to preventing them. This congress brings together midwives, obstetricians, public health professionals, and policymakers to share evidence on antenatal care, safe childbirth, postpartum health, and midwifery-led models of care. It gives equal weight to high-resource and low-resource settings, so delegates leave with solutions that scale.",
    whyAttend: ["Explore evidence on midwifery-led continuity of care and its outcomes","Learn current approaches to obstetric emergencies and postpartum hemorrhage","Discuss respectful maternity care, birth trauma, and perinatal mental health","Share community and rural midwifery programs that have worked","Network with professional midwifery associations from around the world"],
    whoShouldAttend: ["Midwives","Student midwives","Obstetricians and gynecologists","Maternal health nurses","Doulas","Public health officers","NGO and policy professionals","Perinatal researchers"],
    sessions: [
      { title: "Antenatal Care & Risk Assessment", text: "" },
      { title: "Normal Physiological Birth & Intrapartum Care", text: "" },
      { title: "Obstetric Emergencies & Postpartum Hemorrhage", text: "" },
      { title: "Midwifery-Led Continuity of Care Models", text: "" },
      { title: "Respectful Maternity Care & Birth Trauma", text: "" },
      { title: "Perinatal Mental Health", text: "" },
      { title: "Breastfeeding & Lactation Support", text: "" },
      { title: "High-Risk Pregnancy: Preeclampsia, GDM, Preterm Labor", text: "" },
      { title: "Maternal Health in Low-Resource Settings", text: "" },
      { title: "Family Planning & Reproductive Rights", text: "" },
      { title: "Midwifery Education & Regulation", text: "" },
      { title: "Digital Tools in Maternity Care", text: "" },
    ],
  },
  // 4. Global Conference on Public Health & Epidemiology
  {
    slug: "public-health-epidemiology",
    name: "Global Conference on Public Health & Epidemiology",
    shortName: "Public Health & Epidemiology",
    field: "Public Health",
    tagline: "From Data to Policy: Building Healthier Populations",
    dates: "",
    city: "",
    format: "Hybrid: in person and online",
    image: "/images/stage.jpg",
    seo: {
      title: "Public Health & Epidemiology Conference | Atlas Conferences & Events",
      description: "Epidemiologists, policymakers, and public health professionals meet to tackle global health challenges with data and evidence.",
      keywords: ["public health conference","epidemiology conference","global health event","health policy conference"],
    },
    about: "From pandemics to climate-driven disease, the threats to population health are complex and interconnected. This conference connects epidemiologists, biostatisticians, health economists, and policymakers to share methods and evidence that lead to better decisions. The program covers disease surveillance, health equity, environmental health, health systems, and the use of big data and AI in public health.",
    whyAttend: ["Hear from experts in surveillance, outbreak response, and health policy","Learn modern epidemiological and causal inference methods","Present field studies and program evaluations to an international audience","Discuss health equity and the social determinants of health","Network with ministries of health, NGOs, and academic institutions"],
    whoShouldAttend: ["Epidemiologists","Public health officers","Biostatisticians","Health economists","Policymakers","Global health NGOs","MPH and DrPH students","Environmental health scientists","Community health leaders"],
    sessions: [
      { title: "Infectious Disease Epidemiology & Surveillance", text: "" },
      { title: "Chronic & Non-Communicable Disease Epidemiology", text: "" },
      { title: "Health Equity & Social Determinants of Health", text: "" },
      { title: "Environmental & Occupational Health", text: "" },
      { title: "Climate Change & Health", text: "" },
      { title: "Health Policy, Systems & Economics", text: "" },
      { title: "Big Data, AI & Digital Epidemiology", text: "" },
      { title: "Global Health Security & Pandemic Preparedness", text: "" },
      { title: "Maternal, Child & Adolescent Health", text: "" },
      { title: "Health Promotion & Behavior Change", text: "" },
      { title: "Biostatistics & Research Methods", text: "" },
      { title: "One Health: Human, Animal & Environmental Health", text: "" },
      { title: "Urban Health & Built Environment", text: "" },
    ],
  },
  // 5. International Conference on Preventive Medicine & Lifestyle Health
  {
    slug: "preventive-medicine-lifestyle-health",
    name: "International Conference on Preventive Medicine & Lifestyle Health",
    shortName: "Preventive & Lifestyle Medicine",
    field: "Preventive Medicine",
    tagline: "Prevention Is the Best Medicine",
    dates: "",
    city: "",
    format: "Hybrid: in person and online",
    image: "/images/lecture.jpg",
    seo: {
      title: "Preventive Medicine Conference | Lifestyle Medicine | Atlas Conferences & Events",
      description: "Prevention-focused physicians and researchers share evidence on screening, lifestyle medicine, and chronic disease prevention. Join in person or online.",
      keywords: ["preventive medicine conference","lifestyle medicine conference","chronic disease prevention","wellness conference"],
    },
    about: "Most chronic disease can be delayed or prevented, yet healthcare systems still spend most of their resources on treatment. This conference brings together primary care physicians, preventive medicine specialists, lifestyle medicine practitioners, and public health researchers to share evidence on screening, risk-factor control, nutrition, physical activity, sleep, and the behavioral science of lasting change.",
    whyAttend: ["Learn evidence-based screening and risk-stratification strategies","Explore lifestyle medicine interventions with measurable outcomes","Find out how digital health and wearables can support prevention","Discuss workplace and community wellness programs","Earn a certificate documenting your professional development hours"],
    whoShouldAttend: ["Primary care and family physicians","Preventive medicine specialists","Lifestyle medicine practitioners","Occupational health doctors","Dietitians","Health coaches","Nurses","Public health researchers"],
    sessions: [
      { title: "Cardiovascular Risk Prevention", text: "" },
      { title: "Cancer Screening & Early Detection", text: "" },
      { title: "Lifestyle Medicine: Nutrition, Activity, Sleep, Stress", text: "" },
      { title: "Vaccination Across the Lifespan", text: "" },
      { title: "Behavioral Science & Health Coaching", text: "" },
      { title: "Occupational & Workplace Health", text: "" },
      { title: "Digital Health, Wearables & Remote Monitoring", text: "" },
      { title: "Healthy Aging & Longevity", text: "" },
      { title: "Tobacco, Alcohol & Substance Prevention", text: "" },
      { title: "Precision Prevention & Genomic Risk", text: "" },
      { title: "Community-Based Prevention Programs", text: "" },
      { title: "Health Economics of Prevention", text: "" },
    ],
  },
  // 6. World Congress on Neurology & Brain Disorders
  {
    slug: "neurology-brain-disorders",
    name: "World Congress on Neurology & Brain Disorders",
    shortName: "Neurology & Brain Disorders",
    field: "Neurology",
    tagline: "Decoding the Brain, Transforming Neurological Care",
    dates: "",
    city: "",
    format: "Hybrid: in person and online",
    image: "/images/hall.jpg",
    seo: {
      title: "Neurology Conference | Brain Disorders Congress | Atlas Conferences & Events",
      description: "Neurologists and neuroscientists present advances in stroke, epilepsy, movement disorders, and neuroimmunology. Join in person or virtually.",
      keywords: ["neurology conference","brain disorders conference","stroke conference","neuroscience congress"],
    },
    about: "Neurological disorders are a leading cause of disability worldwide. Diagnosis and treatment are advancing quickly, from thrombectomy to gene therapies for rare disease. This congress brings clinical neurologists, neurosurgeons, neuroscientists, and rehabilitation specialists together to review new evidence and practice-changing trials. Interactive case sessions sit alongside basic and translational science.",
    whyAttend: ["Get updates on stroke, epilepsy, MS, Parkinson's, and headache management","Learn about new neuroimaging, biomarkers, and neuromodulation techniques","Discuss challenging cases with experienced clinicians","Present original research and clinical case reports","Connect with neuroscience labs and clinical trial networks"],
    whoShouldAttend: ["Neurologists","Neurosurgeons","Neuroscientists","Neuroradiologists","Neurophysiologists","Rehabilitation physicians","Neuro nurses","Physiotherapists","Residents","PhD students"],
    sessions: [
      { title: "Stroke & Cerebrovascular Disease", text: "" },
      { title: "Epilepsy & Seizure Disorders", text: "" },
      { title: "Movement Disorders & Parkinson's Disease", text: "" },
      { title: "Multiple Sclerosis & Neuroimmunology", text: "" },
      { title: "Headache & Migraine", text: "" },
      { title: "Neuromuscular Disorders & ALS", text: "" },
      { title: "Neurodegeneration & Dementia", text: "" },
      { title: "Neuro-oncology", text: "" },
      { title: "Pediatric Neurology", text: "" },
      { title: "Neuroimaging & Biomarkers", text: "" },
      { title: "Neuromodulation & Neurosurgery", text: "" },
      { title: "Neurorehabilitation", text: "" },
      { title: "Sleep Disorders", text: "" },
      { title: "Neurogenetics & Rare Diseases", text: "" },
    ],
  },
  // 7. International Conference on Psychiatry & Mental Health
  {
    slug: "psychiatry-mental-health",
    name: "International Conference on Psychiatry & Mental Health",
    shortName: "Psychiatry & Mental Health",
    field: "Psychiatry",
    tagline: "Mind Matters: Advancing Research and Compassionate Care",
    dates: "",
    city: "",
    format: "Hybrid: in person and online",
    image: "/images/panel.jpg",
    seo: {
      title: "Psychiatry & Mental Health Conference | Atlas Conferences & Events",
      description: "Psychiatrists, psychologists, and mental health professionals share research on depression, psychosis, trauma, and digital therapeutics. Join us.",
      keywords: ["psychiatry conference","mental health conference","psychology conference","depression research event"],
    },
    about: "One in eight people worldwide lives with a mental disorder, but access to effective care is still unequal. This conference brings together psychiatrists, psychologists, counselors, social workers, and researchers to share advances in diagnosis, psychopharmacology, psychotherapy, and community mental health. New topics this year include psychedelic-assisted therapy, digital mental health, and youth mental health.",
    whyAttend: ["Review the latest evidence on treatment-resistant depression, psychosis, and anxiety","Learn about emerging therapies, including ketamine, psychedelics, and neuromodulation","Explore digital mental health tools and their evidence base","Discuss stigma reduction and community-based care models","Present clinical research and case studies"],
    whoShouldAttend: ["Psychiatrists","Clinical psychologists","Psychiatric nurses","Counselors and therapists","Social workers","Mental health policymakers","Researchers","Trainees"],
    sessions: [
      { title: "Mood Disorders & Treatment-Resistant Depression", text: "" },
      { title: "Schizophrenia & Psychotic Disorders", text: "" },
      { title: "Anxiety, OCD & Trauma-Related Disorders", text: "" },
      { title: "Child & Adolescent Psychiatry", text: "" },
      { title: "Psychopharmacology & Novel Therapeutics", text: "" },
      { title: "Psychedelic-Assisted Therapy", text: "" },
      { title: "Psychotherapy & Evidence-Based Interventions", text: "" },
      { title: "Digital Mental Health & Teletherapy", text: "" },
      { title: "Suicide Prevention", text: "" },
      { title: "Geriatric Psychiatry", text: "" },
      { title: "Perinatal Mental Health", text: "" },
      { title: "Community & Global Mental Health", text: "" },
      { title: "Neurobiology of Mental Illness", text: "" },
    ],
  },
  // 8. Global Conference on Addiction Medicine & Behavioral Health
  {
    slug: "addiction-behavioral-health",
    name: "Global Conference on Addiction Medicine & Behavioral Health",
    shortName: "Addiction Medicine & Behavioral Health",
    field: "Addiction Medicine",
    tagline: "Science, Compassion, Recovery",
    dates: "",
    city: "",
    format: "Hybrid: in person and online",
    image: "/images/stage.jpg",
    seo: {
      title: "Addiction Medicine Conference | Behavioral Health | Atlas Conferences & Events",
      description: "Addiction specialists, clinicians, and researchers meet to advance prevention, treatment, and recovery for substance use and behavioral addictions.",
      keywords: ["addiction conference","addiction medicine conference","behavioral health conference","substance use disorder event"],
    },
    about: "Substance use disorders and behavioral addictions affect millions of families. The overdose crisis has made evidence-based treatment more urgent than ever. This conference brings together addiction physicians, psychiatrists, counselors, harm-reduction workers, and researchers to share what works: from medications for opioid use disorder to peer recovery, digital interventions, and policy reform.",
    whyAttend: ["Get updates on pharmacotherapy for opioid, alcohol, and stimulant use disorders","Learn harm-reduction strategies and how to implement them","Explore behavioral addictions: gambling, gaming, and internet use","Discuss co-occurring mental health disorders and integrated care","Hear from people with lived experience of recovery"],
    whoShouldAttend: ["Addiction medicine physicians","Psychiatrists","Counselors","Social workers","Nurses","Harm-reduction professionals","Policymakers","Criminal justice professionals","Researchers","Recovery advocates"],
    sessions: [
      { title: "Neurobiology of Addiction", text: "" },
      { title: "Opioid Use Disorder & the Overdose Crisis", text: "" },
      { title: "Alcohol Use Disorder", text: "" },
      { title: "Stimulants, Cannabis & Emerging Substances", text: "" },
      { title: "Behavioral Addictions: Gambling, Gaming & Internet", text: "" },
      { title: "Harm Reduction Strategies", text: "" },
      { title: "Co-occurring Disorders & Integrated Care", text: "" },
      { title: "Adolescent & Youth Substance Use", text: "" },
      { title: "Recovery, Peer Support & Relapse Prevention", text: "" },
      { title: "Drug Policy & Criminal Justice", text: "" },
      { title: "Digital & Telehealth Interventions", text: "" },
      { title: "Addiction in Special Populations", text: "" },
    ],
  },
  // 9. International Conference on Alzheimer's Disease & Dementia
  {
    slug: "alzheimers-dementia",
    name: "International Conference on Alzheimer's Disease & Dementia",
    shortName: "Alzheimer's & Dementia",
    field: "Neurology",
    tagline: "Preserving Memory, Restoring Hope",
    dates: "",
    city: "",
    format: "Hybrid: in person and online",
    image: "/images/lecture.jpg",
    seo: {
      title: "Alzheimer's & Dementia Conference | Atlas Conferences & Events",
      description: "Researchers and clinicians share progress in Alzheimer's biomarkers, disease-modifying therapies, and dementia care. Join in person or online.",
      keywords: ["Alzheimer's conference","dementia conference","neurodegeneration congress","memory care event"],
    },
    about: "With anti-amyloid therapies approved and blood-based biomarkers reaching the clinic, Alzheimer's research is moving faster than at any point in the last twenty years. This conference brings neuroscientists, neurologists, geriatricians, and care professionals together to discuss the science of neurodegeneration, early diagnosis, new treatments, and the day-to-day realities of dementia care for patients and families.",
    whyAttend: ["Get updates on disease-modifying therapies and clinical trial results","Learn how blood biomarkers and PET imaging are changing diagnosis","Explore non-pharmacological interventions and caregiver support","Discuss dementia-friendly communities and care models","Present research to a focused, specialist audience"],
    whoShouldAttend: ["Neurologists","Geriatricians","Psychiatrists","Neuroscientists","Dementia care nurses","Occupational therapists","Care home managers","Caregiver support organizations","Pharmaceutical researchers"],
    sessions: [
      { title: "Pathophysiology of Alzheimer's Disease", text: "" },
      { title: "Biomarkers & Early Diagnosis", text: "" },
      { title: "Disease-Modifying Therapies & Clinical Trials", text: "" },
      { title: "Vascular, Lewy Body & Frontotemporal Dementia", text: "" },
      { title: "Genetics & Risk Factors", text: "" },
      { title: "Neuroimaging in Dementia", text: "" },
      { title: "Non-Pharmacological Interventions", text: "" },
      { title: "Caregiving & Family Support", text: "" },
      { title: "Dementia Care Models & Long-Term Care", text: "" },
      { title: "Mild Cognitive Impairment", text: "" },
      { title: "Lifestyle & Dementia Prevention", text: "" },
      { title: "Ethics, Capacity & End-of-Life Care", text: "" },
    ],
  },
  // 10. World Congress on Cancer Research & Oncology
  {
    slug: "cancer-research-oncology",
    name: "World Congress on Cancer Research & Oncology",
    shortName: "Cancer Research & Oncology",
    field: "Oncology",
    tagline: "From Discovery to Cure: Accelerating Cancer Research",
    dates: "",
    city: "",
    format: "Hybrid: in person and online",
    image: "/images/hall.jpg",
    seo: {
      title: "Cancer Research Conference | Oncology Congress | Atlas Conferences & Events",
      description: "Oncologists and cancer scientists present advances in immunotherapy, precision oncology, and early detection. Submit your abstract.",
      keywords: ["cancer conference","oncology conference","cancer research congress","immuno-oncology event"],
    },
    about: "Cancer research is advancing on many fronts at once: immunotherapy, targeted drugs, liquid biopsy, and AI-driven diagnostics. This congress connects basic scientists, medical, surgical, and radiation oncologists, and drug developers to share findings that move discoveries toward patients. Sessions run from tumor biology to survivorship, with dedicated tracks for translational research and young investigators.",
    whyAttend: ["Get updates on immunotherapy, CAR-T, and antibody-drug conjugates","Learn how liquid biopsy and genomic profiling are used in practice","Hear clinical trial results and drug development case studies","Collaborate with academic labs and biotech companies","Present at the Young Oncologist Forum"],
    whoShouldAttend: ["Medical, surgical, and radiation oncologists","Cancer biologists","Pathologists","Oncology nurses","Pharmacists","Biotech and pharma researchers","Clinical trial coordinators","Patient advocates"],
    sessions: [
      { title: "Tumor Biology & Microenvironment", text: "" },
      { title: "Cancer Immunotherapy & Immuno-Oncology", text: "" },
      { title: "Precision Oncology & Targeted Therapy", text: "" },
      { title: "Liquid Biopsy & Early Detection", text: "" },
      { title: "Breast, Lung & Gastrointestinal Cancers", text: "" },
      { title: "Hematologic Malignancies", text: "" },
      { title: "Radiation Oncology & Surgical Innovation", text: "" },
      { title: "Cancer Drug Discovery & Clinical Trials", text: "" },
      { title: "AI & Digital Pathology in Oncology", text: "" },
      { title: "Pediatric Oncology", text: "" },
      { title: "Cancer Epidemiology & Prevention", text: "" },
      { title: "Survivorship, Supportive & Palliative Care", text: "" },
      { title: "Cancer Genomics & Epigenetics", text: "" },
    ],
  },
  // 11. International Conference on Cell & Gene Therapy
  {
    slug: "cell-gene-therapy",
    name: "International Conference on Cell & Gene Therapy",
    shortName: "Cell & Gene Therapy",
    field: "Gene Therapy",
    tagline: "Rewriting Medicine: The Future of Advanced Therapies",
    dates: "",
    city: "",
    format: "Hybrid: in person and online",
    image: "/images/panel.jpg",
    seo: {
      title: "Cell & Gene Therapy Conference | Atlas Conferences & Events",
      description: "Scientists, clinicians, and industry leaders discuss CAR-T, CRISPR, viral vectors, and manufacturing of advanced therapies. Join us in person.",
      keywords: ["cell and gene therapy conference","CRISPR conference","CAR-T conference","advanced therapies event"],
    },
    about: "Gene editing, engineered cell therapies, and viral vector technologies are turning previously untreatable diseases into treatable ones. This conference covers the full journey, from discovery science and preclinical models to manufacturing, regulation, and patient access. It brings academic researchers, clinicians, biotech companies, and regulators together in one place.",
    whyAttend: ["Learn about advances in CRISPR, base editing, and prime editing","Get updates on CAR-T, CAR-NK, and TCR therapies beyond blood cancers","Understand viral and non-viral delivery technologies","Discuss manufacturing, scale-up, and cost challenges","Network with biotech companies, investors, and regulators"],
    whoShouldAttend: ["Molecular biologists","Gene therapy researchers","Hematologists and oncologists","Bioprocess engineers","Regulatory affairs professionals","Biotech executives","Investors","Graduate students"],
    sessions: [
      { title: "Gene Editing: CRISPR, Base & Prime Editing", text: "" },
      { title: "CAR-T & Engineered Immune Cell Therapies", text: "" },
      { title: "Stem Cell Therapies & Regenerative Medicine", text: "" },
      { title: "Viral Vectors: AAV, Lentivirus & Beyond", text: "" },
      { title: "Non-Viral Delivery & Lipid Nanoparticles", text: "" },
      { title: "Gene Therapy for Rare & Inherited Diseases", text: "" },
      { title: "mRNA Therapeutics", text: "" },
      { title: "Manufacturing, CMC & Scale-Up", text: "" },
      { title: "Regulatory Pathways & Approvals", text: "" },
      { title: "Safety, Immunogenicity & Long-Term Follow-Up", text: "" },
      { title: "Market Access & Pricing of Advanced Therapies", text: "" },
      { title: "Allogeneic & Off-the-Shelf Cell Therapies", text: "" },
    ],
  },
  // 12. World Congress on Infectious Diseases
  {
    slug: "infectious-diseases",
    name: "World Congress on Infectious Diseases",
    shortName: "Infectious Diseases",
    field: "Infectious Diseases",
    tagline: "Detect. Prevent. Respond.",
    dates: "",
    city: "",
    format: "Hybrid: in person and online",
    image: "/images/stage.jpg",
    seo: {
      title: "Infectious Diseases Conference | Atlas Conferences & Events",
      description: "Infectious disease physicians, microbiologists, and epidemiologists share research on AMR, emerging pathogens, and outbreak response.",
      keywords: ["infectious disease conference","microbiology conference","AMR conference","virology event"],
    },
    about: "Emerging viruses, antimicrobial resistance, and vector-borne diseases spreading into new regions mean that infectious disease science matters more than ever. This congress brings together clinicians, microbiologists, virologists, and public health experts to share advances in diagnosis, treatment, stewardship, and outbreak preparedness.",
    whyAttend: ["Get updates on antimicrobial resistance and stewardship programs","Learn about rapid diagnostics and genomic surveillance","Discuss emerging and re-emerging pathogens","Review new antivirals, antibiotics, and therapeutic strategies","Present clinical and laboratory research"],
    whoShouldAttend: ["Infectious disease physicians","Clinical microbiologists","Virologists","Epidemiologists","Infection control practitioners","Hospital pharmacists","Public health officials","Researchers"],
    sessions: [
      { title: "Antimicrobial Resistance & Stewardship", text: "" },
      { title: "Emerging & Re-emerging Viral Infections", text: "" },
      { title: "HIV, Hepatitis & Sexually Transmitted Infections", text: "" },
      { title: "Tuberculosis & Respiratory Infections", text: "" },
      { title: "Vector-Borne & Tropical Diseases", text: "" },
      { title: "Fungal Infections", text: "" },
      { title: "Hospital-Acquired Infections & Infection Control", text: "" },
      { title: "Rapid Diagnostics & Genomic Surveillance", text: "" },
      { title: "Novel Antibiotics & Antivirals", text: "" },
      { title: "Pediatric Infectious Diseases", text: "" },
      { title: "Infections in Immunocompromised Hosts", text: "" },
      { title: "Outbreak Preparedness & Response", text: "" },
      { title: "Zoonoses & One Health", text: "" },
    ],
  },
  // 13. International Congress on Vaccines & Immunization
  {
    slug: "vaccines-immunization",
    name: "International Congress on Vaccines & Immunization",
    shortName: "Vaccines & Immunization",
    field: "Vaccinology",
    tagline: "Protecting Generations Through Vaccine Science",
    dates: "",
    city: "",
    format: "Hybrid: in person and online",
    image: "/images/lecture.jpg",
    seo: {
      title: "Vaccines Congress | Immunization Conference | Atlas Conferences & Events",
      description: "Vaccine scientists, immunologists, and public health leaders discuss next-generation vaccines, mRNA platforms, and immunization programs.",
      keywords: ["vaccine conference","immunization congress","vaccinology conference","mRNA vaccine event"],
    },
    about: "Vaccines are among the most cost-effective health interventions ever developed, and the mRNA era has transformed how quickly they can be designed. This congress covers vaccine discovery, clinical development, manufacturing, regulatory science, and the public health challenge of building trust and coverage.",
    whyAttend: ["Learn about mRNA, viral vector, and protein subunit platforms","Get updates on vaccines for TB, malaria, RSV, HIV, and cancer","Discuss vaccine hesitancy and communication strategies","Explore cold-chain and equitable global distribution","Network with researchers, manufacturers, and immunization program leaders"],
    whoShouldAttend: ["Vaccinologists","Immunologists","Infectious disease specialists","Public health officials","Regulatory professionals","Pharma and biotech scientists","Pediatricians","Health communicators"],
    sessions: [
      { title: "Vaccine Immunology & Adjuvants", text: "" },
      { title: "mRNA & Next-Generation Vaccine Platforms", text: "" },
      { title: "Respiratory Vaccines: Influenza, RSV, COVID-19", text: "" },
      { title: "Vaccines for TB, Malaria & HIV", text: "" },
      { title: "Therapeutic & Cancer Vaccines", text: "" },
      { title: "Vaccine Clinical Trials & Regulatory Science", text: "" },
      { title: "Vaccine Safety & Pharmacovigilance", text: "" },
      { title: "Vaccine Hesitancy & Communication", text: "" },
      { title: "Immunization Programs & Coverage", text: "" },
      { title: "Manufacturing & Cold Chain", text: "" },
      { title: "Veterinary & One Health Vaccines", text: "" },
      { title: "Maternal & Pediatric Immunization", text: "" },
    ],
  },
  // 14. Global Conference on Diabetes & Endocrinology
  {
    slug: "diabetes-endocrinology",
    name: "Global Conference on Diabetes & Endocrinology",
    shortName: "Diabetes & Endocrinology",
    field: "Endocrinology",
    tagline: "Balancing Hormones, Changing Lives",
    dates: "",
    city: "",
    format: "Hybrid: in person and online",
    image: "/images/hall.jpg",
    seo: {
      title: "Diabetes & Endocrinology Conference | Atlas Conferences & Events",
      description: "Endocrinologists and diabetes specialists share advances in GLP-1 therapies, technology, thyroid, and hormonal disorders. Join in person or online.",
      keywords: ["diabetes conference","endocrinology conference","thyroid conference","metabolic disease event"],
    },
    about: "Diabetes affects more than half a billion people. New drug classes and continuous glucose monitoring have changed what good diabetes care looks like. This conference covers the full range of endocrinology, including diabetes, thyroid, adrenal, pituitary, bone, and reproductive endocrinology, with practical updates for clinicians and new findings from researchers.",
    whyAttend: ["Get updates on GLP-1, dual-agonist, and SGLT2 therapies","Learn about CGM, insulin pumps, and automated insulin delivery","Discuss diabetes complications and cardio-renal protection","Review advances in thyroid, adrenal, and pituitary disorders","Present research and case reports"],
    whoShouldAttend: ["Endocrinologists","Diabetologists","Primary care physicians","Diabetes educators","Dietitians","Endocrine nurses","Pharmacists","Researchers","Medical device professionals"],
    sessions: [
      { title: "Type 1 Diabetes & Beta-Cell Therapies", text: "" },
      { title: "Type 2 Diabetes: New Pharmacotherapies", text: "" },
      { title: "Diabetes Technology: CGM, Pumps & Closed-Loop Systems", text: "" },
      { title: "Diabetic Complications: Kidney, Eye, Nerve & Foot", text: "" },
      { title: "Gestational Diabetes", text: "" },
      { title: "Thyroid Disorders & Thyroid Cancer", text: "" },
      { title: "Adrenal & Pituitary Disorders", text: "" },
      { title: "Bone Metabolism & Osteoporosis", text: "" },
      { title: "Reproductive Endocrinology & PCOS", text: "" },
      { title: "Pediatric Endocrinology", text: "" },
      { title: "Diabetes Education & Self-Management", text: "" },
      { title: "Cardiometabolic Risk", text: "" },
    ],
  },
  // 15. International Conference on Obesity & Metabolic Health
  {
    slug: "obesity-metabolic-health",
    name: "International Conference on Obesity & Metabolic Health",
    shortName: "Obesity & Metabolic Health",
    field: "Metabolic Health",
    tagline: "Rethinking Obesity: Science, Treatment, and Prevention",
    dates: "",
    city: "",
    format: "Hybrid: in person and online",
    image: "/images/panel.jpg",
    seo: {
      title: "Obesity & Metabolism Conference | Atlas Conferences & Events",
      description: "Obesity researchers and clinicians discuss anti-obesity medications, bariatric surgery, metabolic science, and prevention. Join us in person.",
      keywords: ["obesity conference","metabolism conference","weight management congress","bariatric conference"],
    },
    about: "Obesity is now recognized as a chronic, relapsing disease, and new medications are changing what treatment can achieve. This conference brings together endocrinologists, bariatric surgeons, nutrition scientists, psychologists, and public health experts to share evidence on the biology of obesity, effective treatment, and population-level prevention.",
    whyAttend: ["Review the evidence on new anti-obesity medications and long-term use","Compare surgical and endoscopic bariatric options","Explore appetite regulation, the gut microbiome, and metabolic science","Discuss childhood obesity and prevention policy","Learn multidisciplinary approaches to weight management"],
    whoShouldAttend: ["Endocrinologists","Bariatric surgeons","Primary care physicians","Dietitians","Exercise physiologists","Psychologists","Pediatricians","Public health professionals","Metabolic researchers"],
    sessions: [
      { title: "Biology of Obesity & Appetite Regulation", text: "" },
      { title: "Anti-Obesity Pharmacotherapy", text: "" },
      { title: "Bariatric & Metabolic Surgery", text: "" },
      { title: "Endoscopic Weight-Loss Procedures", text: "" },
      { title: "Nutrition & Dietary Interventions", text: "" },
      { title: "Physical Activity & Exercise Science", text: "" },
      { title: "Childhood & Adolescent Obesity", text: "" },
      { title: "Gut Microbiome & Metabolism", text: "" },
      { title: "Obesity-Related Comorbidities: MASLD, OSA, CVD", text: "" },
      { title: "Psychology of Eating & Weight Stigma", text: "" },
      { title: "Obesity Prevention & Food Policy", text: "" },
      { title: "Metabolic Syndrome & Insulin Resistance", text: "" },
    ],
  },
  // 16. World Congress on Women's Health & Gynecology
  {
    slug: "womens-health-gynecology",
    name: "World Congress on Women's Health & Gynecology",
    shortName: "Women's Health & Gynecology",
    field: "Gynecology",
    tagline: "Advancing Care for Women at Every Stage of Life",
    dates: "",
    city: "",
    format: "Hybrid: in person and online",
    image: "/images/stage.jpg",
    seo: {
      title: "Gynecology & Women's Health Congress | Atlas Conferences & Events",
      description: "Gynecologists, obstetricians, and women's health experts share research on reproductive health, menopause, and gynecologic oncology.",
      keywords: ["gynecology conference","women's health conference","obstetrics congress","fertility conference"],
    },
    about: "Women's health has long been under-researched and under-funded. This congress works to change that, bringing together gynecologists, obstetricians, reproductive specialists, and researchers to cover health across the female lifespan, from adolescence to fertility, pregnancy, menopause, and healthy aging.",
    whyAttend: ["Get updates on endometriosis, PCOS, and fibroid management","Explore advances in fertility treatment and assisted reproduction","Learn about minimally invasive and robotic gynecologic surgery","Discuss menopause care and hormone therapy evidence","Present research in a supportive, multidisciplinary forum"],
    whoShouldAttend: ["Gynecologists","Obstetricians","Reproductive endocrinologists","Gynecologic oncologists","Midwives","Women's health nurses","Primary care physicians","Researchers","Residents"],
    sessions: [
      { title: "Endometriosis & Chronic Pelvic Pain", text: "" },
      { title: "Polycystic Ovary Syndrome", text: "" },
      { title: "Infertility & Assisted Reproductive Technology", text: "" },
      { title: "Minimally Invasive & Robotic Gynecologic Surgery", text: "" },
      { title: "Gynecologic Oncology", text: "" },
      { title: "Menopause & Midlife Health", text: "" },
      { title: "Urogynecology & Pelvic Floor Disorders", text: "" },
      { title: "Adolescent Gynecology", text: "" },
      { title: "Contraception & Family Planning", text: "" },
      { title: "Maternal-Fetal Medicine", text: "" },
      { title: "Women's Cardiovascular & Bone Health", text: "" },
      { title: "Sexual & Reproductive Health Rights", text: "" },
    ],
  },
  // 17. International Conference on Pediatrics & Child Health
  {
    slug: "pediatrics-child-health",
    name: "International Conference on Pediatrics & Child Health",
    shortName: "Pediatrics & Child Health",
    field: "Pediatrics",
    tagline: "Healthy Children, Healthy Future",
    dates: "",
    city: "",
    format: "Hybrid: in person and online",
    image: "/images/lecture.jpg",
    seo: {
      title: "Pediatrics Conference | Child Health | Atlas Conferences & Events",
      description: "Pediatricians and child health professionals share advances in pediatric medicine, development, and adolescent health. Join in person or virtually.",
      keywords: ["pediatrics conference","child health conference","pediatric medicine congress"],
    },
    about: "Children are not small adults. Their care needs specialized knowledge, from infancy to adolescence. This conference brings together general pediatricians, pediatric subspecialists, nurses, and researchers to share updates in clinical practice, developmental science, and child public health.",
    whyAttend: ["Get practical updates across pediatric subspecialties","Learn about advances in pediatric emergency and critical care","Discuss child development, behavior, and mental health","Explore childhood vaccination, nutrition, and prevention","Present case reports and clinical research"],
    whoShouldAttend: ["Pediatricians","Pediatric subspecialists","Pediatric nurses","Family physicians","Child psychologists","Pediatric surgeons","Residents","Child health researchers"],
    sessions: [
      { title: "General Pediatrics & Primary Care", text: "" },
      { title: "Pediatric Emergency & Critical Care", text: "" },
      { title: "Pediatric Infectious Diseases & Immunization", text: "" },
      { title: "Developmental & Behavioral Pediatrics", text: "" },
      { title: "Child & Adolescent Mental Health", text: "" },
      { title: "Pediatric Cardiology", text: "" },
      { title: "Pediatric Neurology", text: "" },
      { title: "Pediatric Endocrinology & Growth", text: "" },
      { title: "Pediatric Nutrition & Gastroenterology", text: "" },
      { title: "Pediatric Pulmonology & Allergy", text: "" },
      { title: "Pediatric Surgery", text: "" },
      { title: "Adolescent Medicine", text: "" },
      { title: "Child Protection & Social Pediatrics", text: "" },
    ],
  },
  // 18. World Congress on Neonatology & Perinatal Medicine
  {
    slug: "neonatology-perinatal-medicine",
    name: "World Congress on Neonatology & Perinatal Medicine",
    shortName: "Neonatology & Perinatal Medicine",
    field: "Neonatology",
    tagline: "The First Days Last a Lifetime",
    dates: "",
    city: "",
    format: "Hybrid: in person and online",
    image: "/images/hall.jpg",
    seo: {
      title: "Neonatology Conference | Perinatal Medicine | Atlas Conferences & Events",
      description: "Neonatologists, NICU nurses, and perinatal specialists share advances in newborn care, prematurity, and neonatal intensive care.",
      keywords: ["neonatology conference","NICU conference","perinatal medicine congress","newborn care event"],
    },
    about: "The first 28 days of life are the most vulnerable period of human life. Advances in neonatal intensive care have greatly improved survival among very premature infants. This congress brings together neonatologists, NICU nurses, obstetricians, and perinatal researchers to share evidence on prematurity, neonatal resuscitation, neuroprotection, and family-integrated care.",
    whyAttend: ["Get updates on respiratory support and lung protection in preterm infants","Learn about neonatal neuroprotection and developmental follow-up","Discuss family-integrated care and the NICU environment","Explore neonatal nutrition and human milk science","Present research and quality improvement projects"],
    whoShouldAttend: ["Neonatologists","NICU nurses","Neonatal nurse practitioners","Obstetricians","Perinatologists","Pediatric residents","Respiratory therapists","Lactation consultants","Researchers"],
    sessions: [
      { title: "Prematurity & Extremely Low Birth Weight Infants", text: "" },
      { title: "Neonatal Resuscitation & Stabilization", text: "" },
      { title: "Neonatal Respiratory Care & BPD", text: "" },
      { title: "Neonatal Neurology & Hypoxic-Ischemic Encephalopathy", text: "" },
      { title: "Neonatal Infections & Sepsis", text: "" },
      { title: "Neonatal Nutrition & Human Milk", text: "" },
      { title: "Neonatal Jaundice & Metabolic Disorders", text: "" },
      { title: "Congenital Anomalies & Neonatal Surgery", text: "" },
      { title: "Family-Integrated Care", text: "" },
      { title: "Neonatal Nursing Practice", text: "" },
      { title: "Perinatal Medicine & Fetal Therapy", text: "" },
      { title: "Long-Term Neurodevelopmental Outcomes", text: "" },
    ],
  },
  // 19. Global Congress on Cardiology & Cardiovascular Medicine
  {
    slug: "cardiology-cardiovascular-medicine",
    name: "Global Congress on Cardiology & Cardiovascular Medicine",
    shortName: "Cardiology & Cardiovascular Medicine",
    field: "Cardiology",
    tagline: "Every Heartbeat Counts",
    dates: "",
    city: "",
    format: "Hybrid: in person and online",
    image: "/images/panel.jpg",
    seo: {
      title: "Cardiology Conference | Heart Congress | Atlas Conferences & Events",
      description: "Cardiologists and cardiovascular scientists present advances in heart failure, interventional cardiology, and prevention. Join in person or online.",
      keywords: ["cardiology conference","heart conference","cardiovascular congress","interventional cardiology event"],
    },
    about: "Cardiovascular disease is still the world's leading cause of death, but innovation in prevention, imaging, and intervention is changing outcomes. This congress brings together clinical and interventional cardiologists, cardiac surgeons, imaging specialists, and researchers to share trial evidence, procedural innovation, and practical guidance.",
    whyAttend: ["Get updates on heart failure therapies and device innovation","Learn about structural and interventional cardiology techniques","Explore cardiac imaging and AI-based diagnostics","Discuss cardiovascular prevention and lipid management","Present clinical research and challenging cases"],
    whoShouldAttend: ["Cardiologists","Interventional cardiologists","Cardiac surgeons","Electrophysiologists","Cardiac imaging specialists","Cardiac nurses","Internists","Researchers","Fellows"],
    sessions: [
      { title: "Heart Failure & Cardiomyopathies", text: "" },
      { title: "Interventional & Structural Cardiology", text: "" },
      { title: "Arrhythmias & Electrophysiology", text: "" },
      { title: "Cardiac Imaging & AI", text: "" },
      { title: "Preventive Cardiology & Lipids", text: "" },
      { title: "Hypertension", text: "" },
      { title: "Coronary Artery Disease & Acute Coronary Syndromes", text: "" },
      { title: "Cardiac Surgery", text: "" },
      { title: "Pediatric & Congenital Heart Disease", text: "" },
      { title: "Cardio-Oncology", text: "" },
      { title: "Women & Cardiovascular Disease", text: "" },
      { title: "Cardiac Rehabilitation", text: "" },
      { title: "Vascular Medicine", text: "" },
    ],
  },
  // 20. International Conference on Traditional, Integrative Medicine & Naturopathy
  {
    slug: "traditional-integrative-medicine",
    name: "International Conference on Traditional, Integrative Medicine & Naturopathy",
    shortName: "Traditional & Integrative Medicine",
    field: "Integrative Medicine",
    tagline: "Bridging Traditional Wisdom and Modern Evidence",
    dates: "",
    city: "",
    format: "Hybrid: in person and online",
    image: "/images/stage.jpg",
    seo: {
      title: "Integrative & Traditional Medicine Conference | Atlas Conferences & Events",
      description: "Practitioners and researchers explore the evidence base for traditional, herbal, and integrative medicine alongside conventional care.",
      keywords: ["traditional medicine conference","integrative medicine conference","naturopathy conference","herbal medicine event"],
    },
    about: "Billions of people use traditional and complementary medicine, often alongside conventional treatment. This conference provides a scientific forum to examine the evidence, safety, and integration of practices such as Ayurveda, Traditional Chinese Medicine, herbal medicine, naturopathy, acupuncture, and mind-body therapies. Research rigor and patient safety are at the center of the program.",
    whyAttend: ["Review clinical evidence for integrative therapies","Learn about herbal pharmacology, safety, and drug interactions","Discuss models for integrating traditional medicine into health systems","Explore regulation, standardization, and quality control","Present research and clinical case series"],
    whoShouldAttend: ["Integrative medicine physicians","Naturopathic doctors","Ayurveda, TCM, and Unani practitioners","Pharmacognosy researchers","Herbalists","Nurses","Pharmacists","Health policymakers"],
    sessions: [
      { title: "Evidence-Based Integrative Medicine", text: "" },
      { title: "Herbal Medicine & Phytopharmacology", text: "" },
      { title: "Ayurveda", text: "" },
      { title: "Traditional Chinese Medicine & Acupuncture", text: "" },
      { title: "Naturopathy & Nutritional Therapy", text: "" },
      { title: "Homeopathy & Unani: Research Perspectives", text: "" },
      { title: "Mind-Body Medicine: Yoga, Meditation & Tai Chi", text: "" },
      { title: "Integrative Oncology", text: "" },
      { title: "Safety, Toxicology & Herb-Drug Interactions", text: "" },
      { title: "Regulation & Quality Standards", text: "" },
      { title: "Integration into Health Systems", text: "" },
      { title: "Ethnobotany & Drug Discovery from Natural Products", text: "" },
    ],
  },
  // 21. Global Conference on Ophthalmology & Vision Science
  {
    slug: "ophthalmology-vision-science",
    name: "Global Conference on Ophthalmology & Vision Science",
    shortName: "Ophthalmology & Vision Science",
    field: "Ophthalmology",
    tagline: "Clear Vision for Everyone",
    dates: "",
    city: "",
    format: "Hybrid: in person and online",
    image: "/images/lecture.jpg",
    seo: {
      title: "Ophthalmology Conference | Vision Science | Atlas Conferences & Events",
      description: "Ophthalmologists and vision scientists share advances in retina, glaucoma, cataract, and refractive surgery. Join in person or online.",
      keywords: ["ophthalmology conference","eye conference","vision science congress","retina conference"],
    },
    about: "Over two billion people live with a vision impairment, and much of it is preventable or treatable. This conference brings together ophthalmologists, optometrists, and vision scientists to share advances in diagnostics, surgery, and therapeutics, from anti-VEGF and gene therapy to AI-based retinal screening.",
    whyAttend: ["Get updates on retinal disease treatment and gene therapy","Learn new cataract and refractive surgery techniques","Explore AI in ophthalmic imaging and screening","Discuss glaucoma management and new drug delivery","Present clinical research and surgical videos"],
    whoShouldAttend: ["Ophthalmologists","Retina, glaucoma, and cornea specialists","Optometrists","Vision scientists","Ophthalmic nurses","Residents","Ophthalmic device professionals"],
    sessions: [
      { title: "Retina & Vitreous Diseases", text: "" },
      { title: "Glaucoma", text: "" },
      { title: "Cataract & Refractive Surgery", text: "" },
      { title: "Cornea & Ocular Surface", text: "" },
      { title: "Pediatric Ophthalmology & Strabismus", text: "" },
      { title: "Neuro-Ophthalmology", text: "" },
      { title: "Oculoplastics & Orbit", text: "" },
      { title: "Uveitis & Ocular Inflammation", text: "" },
      { title: "AI & Imaging in Ophthalmology", text: "" },
      { title: "Ocular Gene & Cell Therapy", text: "" },
      { title: "Myopia Control", text: "" },
      { title: "Community Eye Health & Blindness Prevention", text: "" },
    ],
  },
  // 22. International Conference on Dental Science & Oral Health
  {
    slug: "dental-science-oral-health",
    name: "International Conference on Dental Science & Oral Health",
    shortName: "Dental Science & Oral Health",
    field: "Dentistry",
    tagline: "Innovation for Healthier Smiles",
    dates: "",
    city: "",
    format: "Hybrid: in person and online",
    image: "/images/hall.jpg",
    seo: {
      title: "Dental Conference | Oral Health | Atlas Conferences & Events",
      description: "Dentists and oral health researchers share innovations in digital dentistry, implants, periodontics, and oral medicine. Join us.",
      keywords: ["dental conference","dentistry conference","oral health congress","implant dentistry event"],
    },
    about: "Oral health is closely tied to overall health, yet dental disease remains one of the most common conditions worldwide. This conference brings together general dentists, specialists, and researchers to share developments in digital workflows, implantology, regenerative dentistry, and the links between oral and systemic health.",
    whyAttend: ["Learn about digital dentistry: CAD/CAM, intraoral scanning, and 3D printing","Get updates on implantology and bone regeneration","Explore the oral-systemic health connection","Discuss AI in dental diagnostics","Present research, case series, and clinical innovations"],
    whoShouldAttend: ["General dentists","Orthodontists","Periodontists","Endodontists","Prosthodontists","Oral surgeons","Dental hygienists","Dental researchers","Students","Dental industry professionals"],
    sessions: [
      { title: "Digital Dentistry & CAD/CAM", text: "" },
      { title: "Implantology & Bone Regeneration", text: "" },
      { title: "Periodontology", text: "" },
      { title: "Endodontics", text: "" },
      { title: "Orthodontics & Clear Aligners", text: "" },
      { title: "Prosthodontics & Esthetic Dentistry", text: "" },
      { title: "Oral & Maxillofacial Surgery", text: "" },
      { title: "Pediatric Dentistry", text: "" },
      { title: "Oral Medicine & Oral Cancer", text: "" },
      { title: "Oral-Systemic Health", text: "" },
      { title: "Dental Biomaterials", text: "" },
      { title: "AI in Dentistry", text: "" },
      { title: "Public Health Dentistry", text: "" },
    ],
  },
  // 23. World Congress on Nutrition Science & Clinical Nutrition
  {
    slug: "nutrition-science-clinical-nutrition",
    name: "World Congress on Nutrition Science & Clinical Nutrition",
    shortName: "Nutrition & Clinical Nutrition",
    field: "Nutrition",
    tagline: "Food as Medicine: Nutrition Science for Better Health",
    dates: "",
    city: "",
    format: "Hybrid: in person and online",
    image: "/images/panel.jpg",
    seo: {
      title: "Nutrition Conference | Clinical Nutrition | Atlas Conferences & Events",
      description: "Nutrition scientists and dietitians share research on clinical nutrition, the microbiome, personalized diets, and food policy.",
      keywords: ["nutrition conference","clinical nutrition congress","dietitian conference","food science event"],
    },
    about: "Diet is the leading modifiable risk factor for chronic disease, and nutrition science is moving toward personalization. This congress brings together nutrition scientists, clinical dietitians, physicians, and food technologists to share research on clinical nutrition, the microbiome, precision nutrition, and sustainable food systems.",
    whyAttend: ["Get updates on medical nutrition therapy and clinical guidelines","Explore precision nutrition and nutrigenomics","Learn about the gut microbiome and diet interactions","Discuss malnutrition, food security, and sustainable diets","Present research and practice-based projects"],
    whoShouldAttend: ["Dietitians","Nutrition scientists","Clinicians","Public health nutritionists","Food scientists","Sports nutritionists","Researchers","Students"],
    sessions: [
      { title: "Clinical Nutrition & Medical Nutrition Therapy", text: "" },
      { title: "Precision Nutrition & Nutrigenomics", text: "" },
      { title: "Gut Microbiome & Diet", text: "" },
      { title: "Pediatric & Maternal Nutrition", text: "" },
      { title: "Malnutrition & Food Security", text: "" },
      { title: "Sports & Exercise Nutrition", text: "" },
      { title: "Nutrition in Chronic Disease", text: "" },
      { title: "Functional Foods & Nutraceuticals", text: "" },
      { title: "Enteral & Parenteral Nutrition", text: "" },
      { title: "Geriatric Nutrition", text: "" },
      { title: "Sustainable Diets & Food Systems", text: "" },
      { title: "Nutrition Policy & Public Health", text: "" },
    ],
  },
  // 24. International Summit on Hematology & Blood Disorders
  {
    slug: "hematology-blood-disorders",
    name: "International Summit on Hematology & Blood Disorders",
    shortName: "Hematology & Blood Disorders",
    field: "Hematology",
    tagline: "Advancing the Science of Blood",
    dates: "",
    city: "",
    format: "Hybrid: in person and online",
    image: "/images/stage.jpg",
    seo: {
      title: "Hematology Conference | Blood Disorders | Atlas Conferences & Events",
      description: "Hematologists and researchers present advances in blood cancers, hemoglobinopathies, thrombosis, and transfusion medicine.",
      keywords: ["hematology conference","blood disorders conference","leukemia conference","transfusion medicine event"],
    },
    about: "From gene therapy for sickle cell disease to bispecific antibodies for myeloma, hematology is seeing some of the most significant therapeutic advances in medicine. This summit brings together clinical hematologists, hemato-oncologists, transfusion specialists, and laboratory scientists to discuss benign and malignant hematology.",
    whyAttend: ["Get updates on leukemia, lymphoma, and myeloma therapies","Learn about gene therapy for sickle cell disease and thalassemia","Discuss thrombosis, hemostasis, and anticoagulation","Explore stem cell transplantation and cellular therapy","Present clinical and laboratory research"],
    whoShouldAttend: ["Hematologists","Hemato-oncologists","Transfusion medicine specialists","Pathologists","Laboratory scientists","Transplant physicians","Hematology nurses","Researchers"],
    sessions: [
      { title: "Leukemias", text: "" },
      { title: "Lymphomas", text: "" },
      { title: "Multiple Myeloma & Plasma Cell Disorders", text: "" },
      { title: "Sickle Cell Disease & Thalassemia", text: "" },
      { title: "Anemias & Iron Disorders", text: "" },
      { title: "Thrombosis & Hemostasis", text: "" },
      { title: "Hemophilia & Bleeding Disorders", text: "" },
      { title: "Stem Cell Transplantation", text: "" },
      { title: "CAR-T & Cellular Therapy in Hematology", text: "" },
      { title: "Transfusion Medicine & Blood Banking", text: "" },
      { title: "Myelodysplastic & Myeloproliferative Neoplasms", text: "" },
      { title: "Pediatric Hematology", text: "" },
    ],
  },
  // 25. Global Conference on Immunology & Allergy
  {
    slug: "immunology-allergy",
    name: "Global Conference on Immunology & Allergy",
    shortName: "Immunology & Allergy",
    field: "Immunology",
    tagline: "Understanding Immunity, Advancing Therapy",
    dates: "",
    city: "",
    format: "Hybrid: in person and online",
    image: "/images/lecture.jpg",
    seo: {
      title: "Immunology & Allergy Conference | Atlas Conferences & Events",
      description: "Immunologists and allergists share research on autoimmunity, allergy, immunodeficiency, and immunotherapy. Join in person or virtually.",
      keywords: ["immunology conference","allergy conference","autoimmune disease congress","clinical immunology event"],
    },
    about: "The immune system is involved in almost every disease, from infection and cancer to autoimmunity and allergy. This conference brings together basic immunologists, clinical immunologists, allergists, and rheumatologists to share discoveries in immune mechanisms and the biologic therapies that are changing patient care.",
    whyAttend: ["Get updates on biologic therapies for asthma, atopic dermatitis, and autoimmunity","Learn about food allergy immunotherapy","Explore primary immunodeficiencies and new diagnostics","Discuss immune mechanisms in chronic inflammation","Present basic and clinical immunology research"],
    whoShouldAttend: ["Immunologists","Allergists","Rheumatologists","Dermatologists","Pulmonologists","Pediatricians","Immunology researchers","PhD students"],
    sessions: [
      { title: "Innate & Adaptive Immunity", text: "" },
      { title: "Autoimmune Diseases", text: "" },
      { title: "Allergy & Asthma", text: "" },
      { title: "Food Allergy & Immunotherapy", text: "" },
      { title: "Atopic Dermatitis & Skin Immunology", text: "" },
      { title: "Primary & Secondary Immunodeficiencies", text: "" },
      { title: "Biologics & Targeted Immunotherapies", text: "" },
      { title: "Transplant Immunology", text: "" },
      { title: "Mucosal Immunology & the Microbiome", text: "" },
      { title: "Inflammation & Immunometabolism", text: "" },
      { title: "Pediatric Allergy & Immunology", text: "" },
      { title: "Systems Immunology & Single-Cell Technologies", text: "" },
    ],
  },
];

export const getConferencePage = (slug: string) => CONFERENCE_PAGES.find((c) => c.slug === slug);

/**
 * Conferences that are live on the site (pages, navbar). The other entries stay in CONFERENCE_PAGES, unpublished:
 * add a slug here to publish it.
 */
// All 25 conferences are published (Sanity's "Published" switch is the live source; this is the fallback).
export const PUBLISHED_SLUGS = CONFERENCE_PAGES.map((c) => c.slug);

export const PUBLISHED_CONFERENCES: ConferencePage[] = PUBLISHED_SLUGS.map((s) => getConferencePage(s)).filter(
  (c): c is ConferencePage => Boolean(c),
);

/** A published conference by slug (unpublished ones return undefined, so their URLs 404). */
export const getPublishedConference = (slug: string) =>
  PUBLISHED_SLUGS.includes(slug) ? getConferencePage(slug) : undefined;

/** Groups for the navbar mega-menu (and later the /conferences listing). Every slug above belongs to one group. */
/**
 * Groups of conferences by area (breadcrumbs, badge icon). Colours are not per group: every conference
 * page uses the three site colours.
 */
export type GroupIcon = "stethoscope" | "activity" | "brain" | "ribbon" | "baby" | "heart-pulse";

export const CONFERENCE_GROUPS: { title: string; icon: GroupIcon; slugs: string[] }[] = [
  {
    title: "Nursing & Midwifery",
    icon: "stethoscope",
    slugs: ["nursing-science-practice", "nursing-research-education", "midwifery-maternal-health"],
  },
  {
    title: "Public Health & Prevention",
    icon: "activity",
    slugs: [
      "public-health-epidemiology",
      "preventive-medicine-lifestyle-health",
      "infectious-diseases",
      "vaccines-immunization",
      "nutrition-science-clinical-nutrition",
    ],
  },
  {
    title: "Brain & Mind",
    icon: "brain",
    slugs: ["neurology-brain-disorders", "psychiatry-mental-health", "addiction-behavioral-health", "alzheimers-dementia"],
  },
  {
    title: "Cancer, Blood & Immunity",
    icon: "ribbon",
    slugs: ["cancer-research-oncology", "cell-gene-therapy", "hematology-blood-disorders", "immunology-allergy"],
  },
  {
    title: "Women & Children",
    icon: "baby",
    slugs: ["womens-health-gynecology", "pediatrics-child-health", "neonatology-perinatal-medicine"],
  },
  {
    title: "Clinical Specialties",
    icon: "heart-pulse",
    slugs: [
      "diabetes-endocrinology",
      "obesity-metabolic-health",
      "cardiology-cardiovascular-medicine",
      "ophthalmology-vision-science",
      "dental-science-oral-health",
      "traditional-integrative-medicine",
    ],
  },
];

/** The group a conference belongs to (falls back to the first group). */
export const groupOf = (slug: string) => CONFERENCE_GROUPS.find((g) => g.slugs.includes(slug)) ?? CONFERENCE_GROUPS[0];

/** The groups with each slug resolved to its page (title + link), for menus. */
export const conferenceMenu = () =>
  CONFERENCE_GROUPS.map((g) => ({
    title: g.title,
    items: g.slugs
      .map((s) => getConferencePage(s))
      .filter((c): c is ConferencePage => Boolean(c))
      .map((c) => ({ label: c.shortName, href: `/conferences/${c.slug}` })),
  }));

/** A conference as stored in Sanity: the page content plus its published flag, field group, icon and sort order. */
export type Conference = ConferencePage & { published: boolean; group: string; groupIcon: GroupIcon; order: number };

/** Built-in fallback for the Sanity conference documents (and what the seeder pushes). */
export const LOCAL_CONFERENCES: Conference[] = CONFERENCE_PAGES.map((c, i) => {
  const g = groupOf(c.slug);
  return { ...c, published: PUBLISHED_SLUGS.includes(c.slug), group: g.title, groupIcon: g.icon, order: (i + 1) * 10 };
});

/** Anchor id for a field group on /conferences, e.g. "Brain & Mind" -> "brain-mind". */
export const groupId = (title: string) => title.toLowerCase().replace(/&/g, " ").replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "");

/** Published conferences grouped by their field group, keeping the order of first appearance. */
export function groupConferences<T extends { group: string; groupIcon: GroupIcon }>(list: T[]) {
  const groups: { title: string; icon: GroupIcon; items: T[] }[] = [];
  for (const c of list) {
    const g = groups.find((x) => x.title === c.group);
    if (g) g.items.push(c);
    else groups.push({ title: c.group, icon: c.groupIcon, items: [c] });
  }
  return groups;
}
