let books = JSON.parse(localStorage.getItem("books")) || [];
let editIndex = null;

displayBooks();

function addBook() {

    let title = document.getElementById("title").value.trim();
    let author = document.getElementById("author").value.trim();
    let category = document.getElementById("category").value.trim();
    let bookId = document.getElementById("bookId").value.trim();
    let year = document.getElementById("publicationYear").value.trim();
    let status = document.getElementById("status").value;

    if (
        title === "" ||
        author === "" ||
        category === "" ||
        bookId === "" ||
        year === ""
    ) {
        alert("Please fill all fields");
        return;
    }

   let book = {
    title: title,
    author: author,
    category: category,
    bookId: bookId,
    year: year,
    status: status
};


    if (editIndex === null) {
        books.push(book);
    } else {
        books[editIndex] = book;
        editIndex = null;
    }

    localStorage.setItem("books", JSON.stringify(books));

    clearForm();

    displayBooks();
}

function displayBooks() {

    let table = document.getElementById("bookTableBody");

    table.innerHTML = "";

    books.forEach(function(book, index) {

        table.innerHTML += `
        <tr>

        <td>${book.title}</td>

        <td>${book.author}</td>

        <td>${book.category}</td>

        <td>${book.bookId}</td>

        <td>${book.year}</td>

        <td>${book.status}</td>

        <td>
<button class="edit-btn" onclick="editBook(${index})">Edit</button>

<button class="delete-btn" onclick="deleteBook(${index})">Delete</button>
        </tr>
        </td>
        `;
    });
   

}

function editBook(index) {

    document.getElementById("title").value = books[index].title;

    document.getElementById("author").value = books[index].author;

    document.getElementById("category").value = books[index].category;

    document.getElementById("bookId").value = books[index].bookId;

   document.getElementById("publicationYear").value = books[index].year;

    document.getElementById("status").value = books[index].status;

    editIndex = index;
}

function deleteBook(index) {

    let check = confirm("Are you sure you want to delete this book?");

    if (check) {

        books.splice(index, 1);

        localStorage.setItem("books", JSON.stringify(books));

        displayBooks();
    }

}

function clearForm() {

    document.getElementById("title").value = "";

    document.getElementById("author").value = "";

    document.getElementById("category").value = "";

    document.getElementById("bookId").value = "";

  document.getElementById("publicationYear").value = "";
    document.getElementById("status").value = "Available";

}
function updateBookCount() {

}

function searchBook() {

}



function updateBookCount() {
    document.getElementById("totalBooks").innerText = books.length;
}
updateBookCount();
