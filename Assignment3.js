const readline = require("readline");
const rl = readline.createInterface({
  input: process.stdin,
  output: process.stdout
});
let carNames = ["Small Car", "Sedan", "SUV", "Luxury Car", "Van"];
let carcost = [45, 60, 85, 120, 100];
let serviceNames = ["GPS Navigation", "Child Seat", "Insurance"];
let servicecost = [10, 10, 15];
let chosenCars = [];
let chosenCounts = [];
let carCounts = [];
let additionalServices = [];
let days = 0;
let rentalTotal = 0;
let additionalServiceTotal = 0;
let discount = 0;
console.log("Welcome to CityDrive Car Rentall");
rl.question("Which car do you want? (Small Car / Sedan / SUV / Luxury Car / Van): ", (carInput) => {
  for (let i = 0; i < carNames.length; i++) {
    if (carInput.toLowerCase() === carNames[i].toLowerCase()) {
      chosenCars.push(carNames[i]);
      chosenCounts.push(carcost[i]);
    }
  }
   rl.question("How many do you want? ", (qtyInput) => {
      carCounts.push(Number(qtyInput));
      rl.question("How many days do you want to rent? ", (dayInput) => {
        days = Number(dayInput);
        askService(0);
      });
  });
});
}