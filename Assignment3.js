//Create a user input and output module
const readline = require("readline");
const rl = readline.createInterface({
  input: process.stdin,
  output: process.stdout
});
//Create the names and prices used in the app
let carNames = ["Small Car", "Sedan", "SUV", "Luxury Car", "Van"];
let carcost = [45, 60, 85, 120, 100];
let serviceNames = ["GPS Navigation", "Child Seat", "Insurance"];
let servicecost = [10, 10, 15];
//Create an empty array to store user input data.
let chosenCars = [];
let chosenCounts = [];
let carCounts = [];
let additionalServices = [];
//the user was rented the time
let days = [];
//Create the final system calculation results to store the price calculated later
let rentalTotal = 0;
let additionalServiceTotal = 0;
let discount = 0;
console.log("Welcome to CityDrive Car Rentall");
//Ask the user for the car model they need, then store it in an array.
function askCar() {
  rl.question("Which car do you want? (Small Car / Sedan / SUV / Luxury Car / Van): ", (carInput) => { 
     for (let i = 0; i < carNames.length; i++) {
      if (carInput.toLowerCase() === carNames[i].toLowerCase()) {
      chosenCars.push(carNames[i]);
      chosenCounts.push(carcost[i]);
    }
  }
  //Ask the user for the rental duration and store it in an array.
    rl.question("How many do you want? ", (qtyInput) => {
      carCounts.push(Number(qtyInput));
      rl.question("How many days do you want to rent? ", (dayInput) => {
        days.push(Number(dayInput));
        //Ask the user whether they want to rent another car, if yes, call the askCar function again, if no, calculate the total rental cost and discount.
        rl.question("Do you want to rent another car? (1=Yes, 0=No): ", (ans) => {
          if (Number(ans) === 1) {
            askCar();
          } else { 
            //Extract the corresponding values from the relevant arrays based on the vehicle model and date selected by the user, and calculate rentalTotal.
            for (let i = 0; i < chosenCars.length; i++) {
              rentalTotal += carCounts[i] * chosenCounts[i] * days[i];
              console.log(`${chosenCars[i]}: ${carCounts[i]} x $${chosenCounts[i]} x ${days[i]} days = $${carCounts[i] * chosenCounts[i] * days[i]}`);
            }
            //If the rentalTotal is greater than 300, there is a $30 discount; otherwise, there is no discount.
            if (rentalTotal >= 300) {
              discount = 30;
            } else {
              discount = 0;
            }
            console.log(`Rental Total: $${rentalTotal}`);
            console.log(`Discount: $${discount}`);
            askService(0);
          }
        });
      });
    });
  });
}
askCar();
//Loop to ask the user whether they need any additional services, asking in sequence for each additional service name that was created, where 1 means yes and 0 means no.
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
  console.log("Additional Services:");
  for (let i = 0; i < additionalServices.length; i++) {  
    console.log(additionalServices[i]);
  }
  //Based on the user’s selection from the loop above, review them in order, calculate the corresponding additional service prices, and determine the additionalserviceTotal.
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
  //Calculate the final total amount
  let finalAmount = rentalTotal + additionalServiceTotal - discount;
  //Print the result calculated by the system from the code above.
  console.log("------------------------------------");
  console.log(`Vehicle rental total: $${rentalTotal}`);
  console.log(`Additional services: $${additionalServiceTotal}`);
  console.log(`Discount: $${discount}`);
  console.log(`Final amount: $${finalAmount}`);
  console.log("------------------------------------");

  askPayment(finalAmount);
}
//Next, let's verify whether the amount paid by the user is sufficient.
function askPayment(finalAmount) {
  //Ask the user for the amount paid.
  rl.question("Enter payment amount: $", (payInput) => {
    let payment = Number(payInput);
    //If the entered amount is less than the total amount, output Insufficient payment! Please enter again
    if (payment < finalAmount) {
      console.log("Insufficient payment! Please enter again.");
      askPayment(finalAmount);
      //Else, if the entered amount is greater than or equal to the total amount, output the payment received and change.
    } else {
      let change = payment - finalAmount;
      //Print the payment received and change.
      console.log(`Payment received: $${payment}`);
      console.log(`Change: $${change}`);
      console.log("Thank you for choosing CityDrive!");
      rl.close();
    }
  });
}
