import { daysLeft } from "./careUtils.js";

const plants = [
  { name: "Monstera", daysSinceWater: 3, every: 7 },
  { name: "Aloe", daysSinceWater: 5, every: 10 },
  { name: "Fern", daysSinceWater: 2, every: 3 },
  { name: "Cactus", daysSinceWater: 12, every: 14 },
];

const sorted = [...plants].sort((a, b) => daysLeft(a) - daysLeft(b));

console.log("Plants sorted by days left:");
sorted.forEach((p, i) => {
  console.log(`${i + 1}. ${p.name} - ${daysLeft(p)} day(s)`);
});

const lowest = daysLeft(sorted[0]);

const soonest = sorted.find((p) => daysLeft(p) === lowest);

console.log(`Needs water the soonest: ${soonest.name} (in ${daysLeft(soonest)} day(s))`);