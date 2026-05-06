import type { AssessmentQuestion } from "./types";

export const assessmentQuestions: AssessmentQuestion[] = [
  {
    id: 1,
    question: "What does a tucked tail usually indicate?",
    options: [
      "The dog is excited and ready to play",
      "The dog is feeling fearful, anxious, or submissive",
      "The dog is hungry",
      "The dog wants to go for a walk",
    ],
    correct: 1,
    explanation:
      "A tucked tail is a classic stress signal. The dog is making themselves smaller — they feel unsafe and need space, not pressure.",
  },
  {
    id: 2,
    question: "Your dog growls when you reach into their food bowl. What's the right first move?",
    options: [
      "Punish them — growling is unacceptable",
      "Take the bowl away to show dominance",
      "Stop reaching in. Build value through trade games and hand-feeding instead",
      "Ignore it; they'll grow out of it",
    ],
    correct: 2,
    explanation:
      "A growl is a warning, not a problem to suppress. Punishing it removes the warning but not the feelings underneath. Build positive associations with hands near food.",
  },
  {
    id: 3,
    question: "What's the best approach to leash reactivity (lunging at other dogs on walks)?",
    options: [
      "Use a tighter collar so they can't pull",
      "Avoid all other dogs forever",
      "Manage distance + reward calm engagement with you, gradually closing the gap",
      "Let them 'meet' every dog so they get used to it",
    ],
    correct: 2,
    explanation:
      "Reactivity is fueled by stress and proximity. Work below threshold, reward attention to you, and shrink the bubble over time. Forcing greetings usually makes it worse.",
  },
  {
    id: 4,
    question: "How long can a healthy adult dog typically hold their bladder during the day?",
    options: ["1-2 hours", "4-6 hours", "10-12 hours", "As long as you make them"],
    correct: 1,
    explanation:
      "4-6 hours is a reasonable daytime stretch for most healthy adult dogs. Puppies and seniors need more frequent breaks.",
  },
  {
    id: 5,
    question: "What's the most important ingredient in a well-behaved dog?",
    options: [
      "Expensive treats",
      "Strict punishment for mistakes",
      "Consistency, structure, and meeting their physical and mental needs",
      "Letting them 'be free' with no rules",
    ],
    correct: 2,
    explanation:
      "Dogs thrive on predictability. A clear routine, daily exercise, mental work, and consistent rules are worth more than any tool or treat.",
  },
];

export function badgeFor(score: number, total: number) {
  const pct = (score / total) * 100;
  if (pct >= 90) return { label: "Expert", emoji: "🏆", color: "from-amber-400 to-orange-500" };
  if (pct >= 70) return { label: "Intermediate+", emoji: "🥇", color: "from-orange-400 to-rose-500" };
  if (pct >= 50) return { label: "Intermediate", emoji: "🥈", color: "from-amber-300 to-orange-400" };
  return { label: "Beginner", emoji: "🌱", color: "from-emerald-300 to-emerald-500" };
}
