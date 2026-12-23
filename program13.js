const book = {
    title: "My holiday",
    author: "Leo",
    price: 20
};

console.log("Book Title:", book.title);
console.log("Author:", book.author);

book.price = 15;
book.pages = 180;

console.log(book.title + " by " + book.author + " costs $" + book.price + " and has " + book.pages + " pages.");

console.log(book);