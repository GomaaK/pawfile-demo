import type { Owner } from "./types";

export const owners: Owner[] = [
  {
    slug: "dina-sherif",
    name: "Dina & Sherif",
    avatar: "👫",
    bio: "First-time dog parents to a sensitive little soul. We believe every dog deserves patience, consistency, and a chance to grow at their own pace.",
    memberSince: "Jan 2025",
    location: "Cairo, Egypt",
    assessment: { score: 7, total: 10, label: "Intermediate" },
    journey: [
      {
        date: "Jan 2025",
        title: "Brought Taco home",
        description:
          "Adopted Taco from a friend who couldn't keep him. He was anxious, reactive, and hard to read.",
      },
      {
        date: "Mar 2025",
        title: "First bite incident",
        description:
          "Realized we were way out of our depth. Reached out to Maha for help.",
      },
      {
        date: "Apr 2025",
        title: "Started 2-week aggression rehab",
        description:
          "Two weeks of structured boarding & training. Came home with a different dog and a new playbook.",
      },
      {
        date: "May 2025",
        title: "Daily structure, weekly progress",
        description:
          "We follow the routine, do the drills, and Taco trusts us more every week.",
      },
    ],
    dogSlugs: ["taco"],
  },
  {
    slug: "ahmed",
    name: "Ahmed",
    avatar: "🧑",
    bio: "Two-dog household. Big believer in long walks, structured play, and letting dogs be dogs.",
    memberSince: "Sep 2024",
    location: "Alexandria, Egypt",
    assessment: { score: 9, total: 10, label: "Advanced" },
    journey: [
      {
        date: "2018",
        title: "Got Leo as a puppy",
        description: "Raised from 8 weeks old. Steady, confident, well-socialized.",
      },
      {
        date: "2023",
        title: "Adopted Farkha",
        description:
          "Rescue dog with a rough start. Resource guarding, fear of men, no recall.",
      },
      {
        date: "2024",
        title: "Worked with Maha for 8 weeks",
        description: "Foundation obedience and confidence-building work changed everything.",
      },
    ],
    dogSlugs: ["leo", "farkha"],
  },
  {
    slug: "sara",
    name: "Sara",
    avatar: "👩",
    bio: "Working from home with my best officemate. Buddy is goofy, gentle, and obsessed with tennis balls.",
    memberSince: "Jun 2025",
    location: "Giza, Egypt",
    assessment: { score: 8, total: 10, label: "Intermediate+" },
    journey: [
      {
        date: "Jun 2025",
        title: "Adopted Buddy",
        description: "Found him at a shelter. Skinny, sweet, and immediately attached.",
      },
      {
        date: "Jul 2025",
        title: "Vet check & training plan",
        description:
          "Got him healthy and started basic obedience using PawFile's structured approach.",
      },
      {
        date: "Sep 2025",
        title: "Off-leash recall in safe areas",
        description: "He comes when called. He waits at doors. He's a good boy.",
      },
    ],
    dogSlugs: ["buddy"],
  },
  {
    slug: "youssef",
    name: "Youssef",
    avatar: "🧔",
    bio: "Runner, hiker, dog dad. Max comes everywhere with me — that's the whole point.",
    memberSince: "Mar 2024",
    location: "New Cairo, Egypt",
    assessment: { score: 8, total: 10, label: "Intermediate+" },
    journey: [
      {
        date: "2022",
        title: "Got Max as a pup",
        description: "Working line. Drives me crazy in the best way.",
      },
      {
        date: "2024",
        title: "Joined PawFile",
        description: "Wanted structure for Max's training. The journey log is gold.",
      },
      {
        date: "2025",
        title: "First half-marathon together",
        description: "Max held a perfect heel for 21km. I cried at the finish.",
      },
    ],
    dogSlugs: ["max"],
  },
];

export function getOwner(slug: string) {
  return owners.find((o) => o.slug === slug);
}
