const readline = require("readline");
const rl = readline.createInterface({
  input: process.stdin,
  output: process.stdout
});
  rl.question("How old are you? ", (answer) => {
 const age = Number(answer);
   if (age >= 13) {
    console.log("You can enter the movie night.");
  } else {
    console.log("Sorry, you cannot enter yet.");
 }
   rl.close();
});
