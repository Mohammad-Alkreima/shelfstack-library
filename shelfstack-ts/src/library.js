// "use strict";
// Object.defineProperty(exports, "__esModule", { value: true });
// ==========================
// FUNCTIONS
// ==========================
function addBook(list, book) {
    return [...list, book];
}
function findByIsbn(list, isbn) {
    return list.find(b => b.isbn === isbn);
}
// ==========================
// DEMO
// ==========================
const books = [];
const b1 = {
    id: "b1",
    title: "Clean Code",
    isbn: "978-0132350884",
    author: "Martin"
};
const b2 = {
    id: "b2",
    title: "JS Basics",
    isbn: "123-456",
    author: "Ali"
};
const updatedList = addBook(books, b1);
const finalList = addBook(updatedList, b2);
const found = findByIsbn(finalList, "978-0132350884");
console.log(finalList);
console.log(found);
//# sourceMappingURL=library.js.map