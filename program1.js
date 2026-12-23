
// 引入 readline 模块
const readline = require("readline");

// 创建输入输出接口
const rl = readline.createInterface({
  input: process.stdin,
  output: process.stdout
});

// 车型名称和每日价格数组
let carNames = ["Small Car", "Sedan", "SUV", "Luxury Car", "Van"];
let carPrices = [45, 60, 85, 120, 100];

// 附加服务名称和价格
let serviceNames = ["GPS Navigation", "Child Seat", "Insurance"];
let servicePrices = [10, 10, 15];

// 空数组：用来存用户选的车名、数量、附加服务
let chosenCars = [];
let chosenCounts = [];
let chosenServices = [];

// 保存当前选择的价格和租车天数
let currentPrice = 0;
let days = 0;

console.log("Welcome to CityDrive Car Rentall");

// 第1步：询问用户想要的车名
rl.question("Which car do you want? (Small Car / Sedan / SUV / Luxury Car / Van): ", (carInput) => {

  // 用 for 循环查找用户输入的车型
  for (let i = 0; i < carNames.length; i++) {
    if (carInput.toLowerCase() === carNames[i].toLowerCase()) {
      chosenCars.push(carNames[i]);     // 存车名
      currentPrice = carPrices[i];      // 存单价
    }
  }

  // 如果没找到车型，结束程序
  if (chosenCars.length === 0) {
    console.log("Invalid car type.");
    rl.close();
  } else {
    // 第2步：询问数量
    rl.question("How many do you want? ", (qtyInput) => {
      chosenCounts.push(Number(qtyInput));  // 存数量

      // 第3步：询问租车天数
      rl.question("How many days do you want to rent? ", (dayInput) => {
        days = Number(dayInput);

        // 第4步：递归询问附加服务
        askService(0);
      });
    });
  }
});

// 递归函数：询问3项附加服务，count计数
function askService(count) {
  if (count < 3) {
    rl.question(`Do you want ${serviceNames[count]}? (1=Yes, 0=No): `, (ans) => {
      if (Number(ans) === 1) {
        chosenServices.push(serviceNames[count] + ": $" + servicePrices[count]);
      } else {
        chosenServices.push(serviceNames[count] + ": $0");
      }
      askService(count + 1); // count+1继续问下一项
    });
  } else {
    // 所有问题问完后，计算费用并打印收据
    showReceipt();
  }
}

// 计算并打印收据
function showReceipt() {
  let rentalTotal = 0;
  let serviceTotal = 0;

  console.log("\n===== CITYDRIVE RENTAL RECEIPT =====");

  // 用 for 循环打印车辆费用
  for (let i = 0; i < chosenCars.length; i++) {
    let cost = chosenCounts[i] * currentPrice * days;
    rentalTotal = rentalTotal + cost;
    console.log(`${chosenCars[i]}: ${chosenCounts[i]} x $${currentPrice} x ${days} days = $${cost}`);
  }

  // 用 for 循环打印附加服务
  console.log("\nAdditional Services:");
  for (let i = 0; i < chosenServices.length; i++) {
    console.log(chosenServices[i]);
  }

  // 计算附加服务总价（简单的 if/else 累加）
  for (let i = 0; i < chosenServices.length; i++) {
    if (chosenServices[i].includes("GPS Navigation: $10")) {
      serviceTotal = serviceTotal + 10;
    }
    if (chosenServices[i].includes("Insurance: $15")) {
      serviceTotal = serviceTotal + 15;
    }
  }

  // if/else 判断满300减30
  let discount = 0;
  if (rentalTotal >= 300) {
    discount = 30;
  } else {
    discount = 0;
  }

  let finalAmount = rentalTotal + serviceTotal - discount;

  console.log("\n------------------------------------");
  console.log(`Vehicle rental total: $${rentalTotal}`);
  console.log(`Additional services: $${serviceTotal}`);
  console.log(`Discount: $${discount}`);
  console.log(`Final amount: $${finalAmount}`);
  console.log("------------------------------------");

  // 验证付款
  askPayment(finalAmount);
}

// 递归验证付款金额
function askPayment(finalAmount) {
  rl.question("\nEnter payment amount: $", (payInput) => {
    let payment = Number(payInput);

    if (payment < finalAmount) {
      console.log("Insufficient payment! Please enter again.");
      askPayment(finalAmount);
    } else {
      let change = payment - finalAmount;
      console.log(`Payment received: $${payment}`);
      console.log(`Change: $${change}`);
      console.log("\nThank you for choosing CityDrive!");
      rl.close();
    }
  });
}