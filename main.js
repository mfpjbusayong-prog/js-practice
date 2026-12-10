import { daysLeft } from "./careUtils.js";

const plant = { name: "Monstera", daysSinceWater: 3, every: 7 };

const remaining = daysLeft(plant);

console.log(`${plant.name} needs water in ${remaining} day(s).`);