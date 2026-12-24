const readline = require("readline");

const rl = readline.createInterface({
  input: process.stdin,
  output: process.stdout
});

rl.question ("Price of first item: ", (first) => {
  rl.question ("Price of second item: ", (second) => {
    const price1 = Number(first);
    const price2 = Number(second);
    const total = price1 + price2;

    console.log(`Total cost: $${total}`);
    rl.close();
  });
});                                         