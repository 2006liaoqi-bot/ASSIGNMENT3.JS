const readline = require("readline");
const userInput = readline.createInterface({
  input: process.stdin,
  output: process.stdout
});
function checkAge(answer) {
  let age = Number(answer);
      console.log("Your age is: " + age);
    if (age >= 18) {
      console.log("You are an adult.");
    } else {
      console.log("You are under 18.");
    }
userInput.close();  
}
userInput.question("Enter your age: ", checkAge);
