const readline = require("readline");

const rl = readline.createInterface({
  input: process.stdin,
  output: process.stdout
});
rl.question("Price of first item: ", (first) => {
  rl.question("Price of second item: ", (second) => {
    rl.question("Price of third item: ", (third) => {
      rl.question("Price of fourth item: ", (fourth) => {
        const price1 = Number(first);
        const price2 = Number(second);
        const price3 = Number(third);
        const price4 = Number(fourth);
        const total = price1 + price2 + price3 + price4;
        console.log(`Total cost: $${total}`);
        rl.close();
      });
    });
  });
});