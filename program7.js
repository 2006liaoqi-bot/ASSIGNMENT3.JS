function calculateTotal(price, quantity) {
    let total = price * quantity;
    return total;
}

let result = calculateTotal(10, 3);
console.log("Total Price: $" + result);