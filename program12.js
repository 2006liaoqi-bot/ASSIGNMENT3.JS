const readline = require("node:readline");
const rl = readline.createInterface({
  input: process.stdin,
  output: process.stdout
});
rl.question("Enter a whole number:", (answer) => {
    console.log(Number(answer) % 2 === 0 ? "Even" : "Odd");
    rl.close();
});