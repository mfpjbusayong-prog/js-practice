const startPlants = [
  { name: "Monstera", daysSinceWater: 3, every: 7 },   // Plant 1
  { name: "Aloe", daysSinceWater: 5, every: 10 },      // Plant 2
  { name: "Fern", daysSinceWater: 2, every: 3 },       // Plant 3
];

const { name, daysSinceWater, every } = startPlants[0];

console.log("First plant:", name, daysSinceWater, every);

const plants = [
  ...startPlants,                                      // Copies the 3 plants
  { name: "Cactus", daysSinceWater: 13, every: 14 },   // Fourth plant
];

const names = plants.map((p) => p.name);

const thirsty = plants.filter((p) => p.daysSinceWater >= p.every - 1);

const total = plants.reduce((sum, p) => sum + p.daysSinceWater, 0);

console.log("Names:", names);
console.log("Thirsty plants:", thirsty);
console.log("Total days:", total);