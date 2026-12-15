import type { Trainer } from "./types";

export const trainers: Trainer[] = [
  {
    slug: "maha",
    name: "Maha",
    title: "Dog Behaviorist & Trainer",
    emoji: "👩‍🏫",
    bio: "I've been working with dogs for over a decade — the calm ones, the chaotic ones, and especially the ones everyone else gave up on. My approach is built on calm leadership, clear communication, and giving every dog a job to do. I don't believe in shortcuts, but I do believe in transformation. If you're willing to do the work, your dog can change.",
    specialties: ["Aggression Rehab", "Basic Obedience", "Behavioral Modification", "Puppy Training"],
    methodology:
      "Balanced training rooted in canine psychology. I read the dog first, then build the plan. Every program starts with a structured routine, layered obedience, and clear handler-dog communication. We work on triggers in real environments — not in a sterile training room — because that's where the dog actually lives.",
    portfolio: [
      {
        dog: "Taco",
        emoji: "🌮",
        before: "Bite history, fear-reactive, no impulse control",
        after: "Calm at home, walks at heel, trusted around guests",
      },
      {
        dog: "Leo",
        emoji: "🦁",
        before: "Pulled on leash, mouthy with strangers",
        after: "Therapy-dog calm. Visits hospitals with Ahmed.",
      },
      {
        dog: "Farkha",
        emoji: "🐔",
        before: "Resource guarding, terrified of men, no recall",
        after: "Reliable recall, eats peacefully, trusts Ahmed completely",
      },
    ],
    programs: [
      {
        name: "2-Week Aggression Rehab",
        duration: "14 days, boarding",
        description:
          "Intensive board-and-train for dogs with bite history or serious reactivity. Includes daily structure, foundation obedience, trigger desensitization, and a 2-day owner handover.",
      },
      {
        name: "8-Week Basic Obedience",
        duration: "8 weekly sessions",
        description:
          "Foundation course for puppies and adult dogs. Sit, down, stay, come, place, leash manners, real-world distractions. Owner does the work — I coach.",
      },
      {
        name: "Boarding & Training",
        duration: "Custom (1-3 weeks)",
        description:
          "For owners who travel or need a head start. Your dog stays with me, gets daily training, and comes home with a personalized continuation plan.",
      },
    ],
  },
  {
    slug: "rami",
    name: "Rami",
    title: "Puppy & Family Dog Specialist",
    emoji: "🧑‍🏫",
    bio: "Puppies, kids, busy households — that's my zone. I help families set up the next 10 years right.",
    specialties: ["Puppy Training", "Kids & Dogs", "Crate Training", "Socialization"],
    methodology: "Reward-based, family-friendly, repeatable.",
    portfolio: [],
    programs: [
      {
        name: "Puppy Foundations",
        duration: "6 weeks",
        description: "Crate, potty, bite inhibition, recall, socialization windows.",
      },
    ],
  },
];

export function getTrainer(slug: string) {
  return trainers.find((t) => t.slug === slug);
}
