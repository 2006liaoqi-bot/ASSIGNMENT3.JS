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
function askService(count) {
  if (count < 3) {
    rl.question(`Do you want ${serviceNames[count]}? (1=Yes, 0=No): `, (ans) => {
      if (Number(ans) === 1) {
        additionalServices.push(serviceNames[count] + ": $" + servicecost[count]);
      } else {
        additionalServices.push(serviceNames[count] + ": $0");
      }
      askService(count + 1);
    });
  } else {
    showReceipt();
  }
}
function showReceipt() {
  for (let i = 0; i < chosenCars.length; i++) {
    rentalTotal = carCounts[i] * chosenCounts[i] * days;
    console.log(`${chosenCars[i]}: ${carCounts[i]} x $${chosenCounts[i]} x ${days} days = $${rentalTotal}`);
  }
  console.log("Additional Services");
  for (let i = 0; i < additionalServices.length; i++) { 
    console.log(additionalServices[i]);
  }
  for (let i = 0; i < additionalServices.length; i++) {
    if (additionalServices[i].includes("GPS Navigation: $10")) {
      additionalServiceTotal = additionalServiceTotal + 10;
    }
    if (additionalServices[i].includes("Insurance: $15")) {
      additionalServiceTotal = additionalServiceTotal + 15;
    }
    if (additionalServices[i].includes("Child Seat: $10")) {
      additionalServiceTotal = additionalServiceTotal + 10;
    }
  }
  if (rentalTotal >= 300) {
    discount = 30;
  } else {
    discount = 0;
  }
  let finalAmount = rentalTotal + additionalServiceTotal - discount;
  console.log("------------------------------------");
  console.log(`Vehicle rental total: $${rentalTotal}`);
  console.log(`Additional services: $${additionalServiceTotal}`);
  console.log(`Discount: $${discount}`);
  console.log(`Final amount: $${finalAmount}`);
  console.log("------------------------------------");

  askPayment(finalAmount);
}
function askPayment(finalAmount) {
  rl.question("Enter payment amount: $", (payInput) => {
    let payment = Number(payInput);

    if (payment < finalAmount) {
      console.log("Insufficient payment! Please enter again.");
      askPayment(finalAmount);
    } else {
      let change = payment - finalAmount;
      console.log(`Payment received: $${payment}`);
      console.log(`Change: $${change}`);
      console.log("Thank you for choosing CityDrive!");
      rl.close();
    }
  });
}