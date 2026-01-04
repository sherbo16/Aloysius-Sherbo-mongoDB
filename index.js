const mongoose = require('mongoose');


mongoose.connect('mongodb://localhost:27017/libraryDB')
    .then(() => console.log("DB Connected!"))
    .catch(err => console.log(err));


const Book = mongoose.model('Book', new mongoose.Schema({
    title: String,
    author: String,
    category: String,
    publishedYear: Number,
    availableCopies: { type: Number, min: [0, "Stock cannot be negative"] } 
}));


async function startApp() {
    
   
    await Book.deleteMany({});

   
    await Book.insertMany([
        { title: "Book A", author: "Author 1", category: "Sci-Fi", publishedYear: 2020, availableCopies: 5 },
        { title: "Book B", author: "Author 2", category: "Tech", publishedYear: 2018, availableCopies: 2 },
        { title: "Book C", author: "Author 3", category: "History", publishedYear: 2010, availableCopies: 0 },
        { title: "Book D", author: "Author 4", category: "Sci-Fi", publishedYear: 2016, availableCopies: 10 },
        { title: "Book E", author: "Author 5", category: "Tech", publishedYear: 2005, availableCopies: 4 },
        { title: "Book F", author: "Author 6", category: "History", publishedYear: 2022, availableCopies: 6 },
        { title: "Book G", author: "Author 7", category: "Sci-Fi", publishedYear: 2011, availableCopies: 3 }
    ]);
    console.log("✅ 7 Books Inserted");

   
    const allBooks = await Book.find(); 
    console.log("Total Books:", allBooks.length);

    const recentBooks = await Book.find({ publishedYear: { $gt: 2015 } });
    console.log("Books after 2015:", recentBooks.length);

    
    
    let book = await Book.findOne({ title: "Book A" });

    
    if (!book) {
        console.log("❌ Error: Book not found");
    } else if (book.availableCopies > 0) {
        book.availableCopies = book.availableCopies - 1;
        await book.save();
        console.log("✅ Book Borrowed. Balance:", book.availableCopies);
    } else {
        console.log("❌ Error: Out of Stock!");
    }

   
    let deleteStatus = await Book.deleteOne({ availableCopies: 0 });
    console.log("Deleted books with 0 copies:", deleteStatus.deletedCount);

   
    mongoose.connection.close();
}

startApp();