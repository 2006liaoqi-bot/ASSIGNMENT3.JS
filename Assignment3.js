const readline = require("readline");
const rl = readline.createInterface({
  input: process.stdin,
  output: process.stdout
});
let carQuestions = ["Small Cars", "Sedans", "SUVs", "Luxury Cars", "Vans"];
let carNames = ["Small Car", "Sedan", "SUV", "Luxury Car", "Van"];
let carPrices = [45, 60, 85, 120, 100];
let serviceNames = ["GPS Navigation", "Child Seat", "Insurance"];
let servicePrices = [10, 10, 15];
let carCounts = [];
let serviceCosts = [];
let days = 0;

