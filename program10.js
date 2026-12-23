let readline = require("node:readline");
let rl = readline.createInterface({
  input: process.stdin,
  output: process.stdout
});
function checkNumber(answer) {
    let number = Number(answer);
    if (number % 2 === 0) {
        console.log("Even");
    } else {
        console.log("Odd");
    }
    rl .close();
}
rl.question("Enter a whole number: ", checkNumber);
