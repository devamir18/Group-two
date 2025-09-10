// server.mjs (or server.js if "type": "module")
import express from "express";
import cors from "cors";

const app = express();
const PORT = 5000;

app.use(cors());
app.use(express.json());

// Books grouped by category, 3 books each
const books = [
  // Science
  {
    id: 1,
    title: "Introduction to Physics",
    author: "Jane Smith",
    category: "Science",
    cover_image: "https://placehold.co/300x400?text=Physics+1",
    description: "Basics of mechanics, energy, and motion.",
    pdf_link: "https://example.com/books/physics1.pdf"
  },
  {
    id: 2,
    title: "Chemistry Fundamentals",
    author: "Albert Newton",
    category: "Science",
    cover_image: "https://placehold.co/300x400?text=Chemistry",
    description: "Learn the core principles of chemistry.",
    pdf_link: "https://example.com/books/chemistry.pdf"
  },
  {
    id: 3,
    title: "Biology for Beginners",
    author: "Clara Darwin",
    category: "Science",
    cover_image: "https://placehold.co/300x400?text=Biology",
    description: "An introduction to living organisms and ecosystems.",
    pdf_link: "https://example.com/books/biology.pdf"
  },

  // Technology
  {
    id: 4,
    title: "Mastering Web Development",
    author: "John Doe",
    category: "Technology",
    cover_image: "https://placehold.co/300x400?text=Web+Dev+1",
    description: "Learn HTML, CSS, JavaScript, and React step by step.",
    pdf_link: "https://example.com/books/webdev1.pdf"
  },
  {
    id: 5,
    title: "AI & Machine Learning",
    author: "Ada Lovelace",
    category: "Technology",
    cover_image: "https://placehold.co/300x400?text=AI+ML",
    description: "A beginner-friendly introduction to AI and ML concepts.",
    pdf_link: "https://example.com/books/ai.pdf"
  },
  {
    id: 6,
    title: "Data Structures & Algorithms",
    author: "Grace Hopper",
    category: "Technology",
    cover_image: "https://placehold.co/300x400?text=DSA",
    description: "Learn fundamental programming concepts and algorithms.",
    pdf_link: "https://example.com/books/dsa.pdf"
  },

  // Literature
  {
    id: 7,
    title: "African Literature Classics",
    author: "Chinua Achebe",
    category: "Literature",
    cover_image: "https://placehold.co/300x400?text=Literature+1",
    description: "A collection of classic African literary works.",
    pdf_link: "https://example.com/books/africa1.pdf"
  },
  {
    id: 8,
    title: "Modern Poetry",
    author: "Maya Angelou",
    category: "Literature",
    cover_image: "https://placehold.co/300x400?text=Poetry",
    description: "A collection of modern poems from around the world.",
    pdf_link: "https://example.com/books/poetry.pdf"
  },
  {
    id: 9,
    title: "Shakespeare's Plays",
    author: "William Shakespeare",
    category: "Literature",
    cover_image: "https://placehold.co/300x400?text=Shakespeare",
    description: "Famous plays by the legendary playwright.",
    pdf_link: "https://example.com/books/shakespeare.pdf"
  }
];

// Get all books
app.get("/api/books", (req, res) => res.json(books));

// Get book by ID
app.get("/api/books/:id", (req, res) => {
  const book = books.find(b => b.id === Number(req.params.id));
  if (!book) return res.status(404).json({ message: "Book not found" });
  res.json(book);
});

// Get books by category
app.get("/api/books/category/:category", (req, res) => {
  const categoryBooks = books.filter(
    b => b.category.toLowerCase() === req.params.category.toLowerCase()
  );
  if (categoryBooks.length === 0)
    return res.status(404).json({ message: "No books in this category" });
  res.json(categoryBooks);
});

app.listen(PORT, () => {
  console.log(`📚 E-Library API running on http://localhost:${PORT}`);
});
