// PLACEHOLDER TESTIMONIALS: the layout is kept, but there are no real quotes yet.
// Replace each entry with a genuine, permissioned quote (name, role, institution) before launch.
// Never publish invented testimonials.

export interface Review {
  name: string;
  username: string;
  body: string;
  /** Optional photo URL. Without one, an initials avatar is shown. */
  profile?: string;
}

const placeholder = (role: string): Review => ({
  name: "Testimonial placeholder",
  username: role,
  body: "[ATTENDEE TESTIMONIAL: a genuine, permissioned quote will appear here once received.]",
});

export const REVIEWS: Review[] = [
  placeholder("[Name], Physician, [Institution]"),
  placeholder("[Name], Registered Nurse, [Institution]"),
  placeholder("[Name], Researcher, [University]"),
  placeholder("[Name], Physical Therapist, [Institution]"),
  placeholder("[Name], Public Health Professional, [Organization]"),
  placeholder("[Name], Healthcare Educator, [University]"),
];
