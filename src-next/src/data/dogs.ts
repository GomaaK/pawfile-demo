import type { Dog } from "./types";
import { tacoSessions } from "./training-sessions";
import ricky from "./ricky.json";
import type { Skill, MediaItem } from "./types";

export const dogs: Dog[] = [
  {
    slug: "ricky",
    name: "Ricky",
    emoji: "🐩",
    breed: "Poodle",
    personality: ["Friendly", "Affectionate", "Pushy with space", "Loves people"],
    hero: "🐩",
    trainer: "maha",
    real: true,
    photo: "ricky.jpg",
    about:
      "A friendly, affectionate poodle who loves people. His big topics are staying put until released, loose-leash walking, and respecting personal space.",
    skills: ricky.skills as Skill[],
    media: ricky.media as MediaItem[],
    guides: ricky.guides,
  },
  {
    slug: "taco",
    name: "Taco",
    emoji: "🌮",
    breed: "Mixed (small terrier-type)",
    age: "3 years",
    ownerSlug: "dina-sherif",
    personality: ["Sensitive", "Loyal", "Independent", "Smart", "Reactive when cornered"],
    hero: "🐕",
    trainer: "maha",
    sessions: tacoSessions,
    commands: [
      { name: "Sh", meaning: "No / Stop that", signal: "Index finger to lips", level: "beginner", progress: 70 },
      { name: "Break", meaning: "Task is over, you're free", signal: "Open palm flick out", level: "beginner", progress: 65 },
      { name: "Place", meaning: "Four paws on the target", signal: "Point to bed/mat", level: "beginner", progress: 80 },
      { name: "Stay", meaning: "Don't move from this spot", signal: "Flat palm forward", level: "beginner", progress: 60 },
      { name: "Out", meaning: "Spit it out / drop it", signal: "Open hand down", level: "beginner", progress: 55 },
      { name: "Off", meaning: "Get off the furniture", signal: "Sweep down motion", level: "beginner", progress: 75 },
      { name: "Sit", meaning: "Put your bottom down", signal: "Palm up, lift", level: "beginner", progress: 90 },
      { name: "Down", meaning: "Lie down", signal: "Flat hand to ground", level: "beginner", progress: 70 },
      { name: "Come", meaning: "Close enough to grab the collar", signal: "Two-handed clap toward chest", level: "beginner", progress: 50 },
      { name: "Leave it", meaning: "Disengage attention", signal: "Verbal + body block", level: "beginner", progress: 60 },
    ],
    issues: [
      {
        title: "Resource Guarding (food bowl)",
        description: "Used to growl when approached during meals. Working on hand-feeding and trade games.",
        progress: 70,
        status: "Improving",
      },
      {
        title: "Touch Sensitivity While Sleeping",
        description: "Bite trigger when startled awake. Strict 'let sleeping dogs lie' rule + cued wake-up.",
        progress: 55,
        status: "In Progress",
      },
      {
        title: "Leash Reactivity",
        description: "Used to lunge at other dogs on walks. Now redirects to handler in 80% of encounters.",
        progress: 80,
        status: "Improving",
      },
      {
        title: "Door Bolting",
        description: "Would race out any open door. Now waits at the threshold until released.",
        progress: 95,
        status: "Resolved",
      },
    ],
    routine: [
      { time: "7:00 AM", emoji: "☀️", activity: "Wake up & potty" },
      { time: "7:30 AM", emoji: "🍳", activity: "Breakfast or fetch" },
      { time: "9:00 AM", emoji: "💤", activity: "Morning nap" },
      { time: "1:00 PM", emoji: "🚶", activity: "Potty break" },
      { time: "2:00 PM", emoji: "😌", activity: "Afternoon chill" },
      { time: "5:00 PM", emoji: "🦮", activity: "20-30 min structured walk" },
      { time: "6:30 PM", emoji: "🍖", activity: "Dinner" },
      { time: "7:30 PM", emoji: "🧘", activity: "Wind down" },
      { time: "8:00 PM", emoji: "🚱", activity: "Water removed" },
      { time: "10:00 PM", emoji: "🌙", activity: "Final potty & bed" },
    ],
    beforeAfter: [
      {
        area: "Walks",
        before: "Lunged at every passing dog. Pulled the whole way. Came home over-stimulated.",
        after: "Walks at heel. Checks in at every distraction. Comes home tired and content.",
      },
      {
        area: "Strangers at the door",
        before: "Frenzied barking, would not settle for 20+ minutes after a guest arrived.",
        after: "Goes to 'place' on cue. Settles within 2 minutes. Greets calmly when released.",
      },
      {
        area: "Food bowl",
        before: "Stiff body, low growl when approached. Multiple near-bites.",
        after: "Eats relaxed. Will pause and look up when we walk past. No guarding behavior in 6 weeks.",
      },
    ],
    report: [
      {
        heading: "General Assessment",
        body: "Taco is a sensitive little dog who could lash out and bite to defend himself in certain situations. He needs calm leadership, daily exercise, mental stimulation, and jobs to do. He doesn't like a lot of touching — he comes to you when he wants affection.",
      },
      {
        heading: "Bite Triggers",
        body: "Touch while sleeping, touch while stressed, touch when human is angry, forcing body against will, intimidating behavior, being cornered.",
      },
      {
        heading: "Commands",
        body: "Sh (no/stop), Break (task over), Place (four paws on target), Stay (don't move), Out (spit out), Off (get off furniture), Sit, Down, Come (close enough to grab collar), Leave it (disengage attention). All at beginner level.",
      },
      {
        heading: "Routine",
        body: "Wake → potty → breakfast or fetch → morning nap → 1pm potty break → afternoon chill → 5pm 20-30min walk → dinner → wind down → 8pm water removed → final potty → bed.",
      },
      {
        heading: "What's Next",
        body: "Continue building trust, teach alternative coping mechanisms, advance obedience commands, raise confidence.",
      },
    ],
    gallery: [
      { tab: "Training", emoji: "🎯", caption: "Place command in the living room" },
      { tab: "Training", emoji: "🦮", caption: "Heel position on a slip lead" },
      { tab: "Training", emoji: "🪑", caption: "Long-duration down-stay" },
      { tab: "Training", emoji: "🎾", caption: "Fetch as a structured drill" },
      { tab: "Home Life", emoji: "🛋️", caption: "Off the furniture, on his bed" },
      { tab: "Home Life", emoji: "🥣", caption: "Calm at the food bowl" },
      { tab: "Home Life", emoji: "💤", caption: "Afternoon nap in his spot" },
      { tab: "Home Life", emoji: "🪟", caption: "Window watching, no barking" },
      { tab: "Achievements", emoji: "🏅", caption: "First successful guest visit" },
      { tab: "Achievements", emoji: "🥇", caption: "30-second stay milestone" },
      { tab: "Achievements", emoji: "🎖️", caption: "Two weeks zero-incident" },
      { tab: "Achievements", emoji: "🏆", caption: "Aggression rehab graduate" },
    ],
    trainerNote:
      "Taco is one of the most genuinely sweet dogs I've worked with — under all the fear. Dina and Sherif have done the work, and it shows. My recommendation: stay the course. Keep the routine sacred. Don't let visitors hand-feed him for the next 60 days. Practice 'place' every single day. Re-test recall on a long line every two weeks. He'll keep climbing.",
  },
  {
    slug: "leo",
    name: "Leo",
    emoji: "🦁",
    breed: "Golden Retriever",
    age: "7 years",
    ownerSlug: "ahmed",
    personality: ["Steady", "Friendly", "Obedient", "Loves water"],
    hero: "🐕‍🦺",
    trainer: "maha",
  },
  {
    slug: "farkha",
    name: "Farkha",
    emoji: "🐔",
    breed: "Baladi mix (rescue)",
    age: "5 years",
    ownerSlug: "ahmed",
    personality: ["Smart", "Cautious", "Came around", "Velcro dog"],
    hero: "🐕",
    trainer: "maha",
  },
  {
    slug: "buddy",
    name: "Buddy",
    emoji: "🐾",
    breed: "Mixed (medium)",
    age: "4 years",
    ownerSlug: "sara",
    personality: ["Goofy", "Gentle", "Ball-obsessed", "Couch potato"],
    hero: "🦮",
  },
  {
    slug: "max",
    name: "Max",
    emoji: "💪",
    breed: "Belgian Malinois",
    age: "3 years",
    ownerSlug: "youssef",
    personality: ["High-drive", "Athletic", "Focused", "Velcro"],
    hero: "🐕",
  },
];

export function getDog(slug: string) {
  return dogs.find((d) => d.slug === slug);
}

export function getDogsByOwner(ownerSlug: string) {
  return dogs.filter((d) => d.ownerSlug === ownerSlug);
}
