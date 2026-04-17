// ==========================
// TYPES
// ==========================
type BookId = string;

interface Book {
    id: string;
    title: string;
    isbn: string;
    author: string;
}

interface Loan {
    id: string;
    bookId: string;
    memberId: string;
}

// ==========================
// FUNCTIONS
// ==========================
function addBook(list: Book[], book: Book): Book[] {
    return [...list, book];
}

function findByIsbn(list: Book[], isbn: string): Book | undefined {
    return list.find(b => b.isbn === isbn);
}

// ==========================
// DEMO
// ==========================
const books: Book[] = [];

const b1: Book = {
    id: "b1",
    title: "Clean Code",
    isbn: "978-0132350884",
    author: "Martin"
};

const b2: Book = {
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