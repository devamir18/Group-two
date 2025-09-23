// server.mjs (or server.js if "type": "module")
import express from "express";
import cors from "cors";
import path from "path";
import { fileURLToPath } from "url";
import fs from "fs";


// Fix for __dirname in ES modules
const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const app = express();
const PORT = 5000;

app.use(
  cors({
    origin: "http://localhost:5173",
    methods: ["GET", "POST"],
    credentials: true,
  })
);
       
app.use(express.json());
 app.use("/pdfs", express.static(path.join(process.cwd(), "pdfs")));
// ================== USERS ==================
const users = [
  { id: 1, name: "John Doe", email: "john@example.com", password: "12345", role: "user", favorites: [] },
  { id: 2, name: "Admin User", email: "admin@example.com", password: "admin123", role: "admin", favorites: [] },
  { id: 3, name: "Admin User", email: "admin@example.com", password: "admin123", role: "admin", favorites: [] },
];

// ================== BOOKS ==================
const books = [
  // Science
  { id: 1, title: "Introduction to Physics", author: "musa mosh", category: "Science", cover_image: "https://covers.openlibrary.org/b/id/10521205-L.jpg", favorites: [],  pdf: "pdfs/1.pdf"  },
  { id: 2, title: "Advanced Chemistry", author: "John Doe", category: "Science", cover_image: "https://covers.openlibrary.org/b/id/8225631-L.jpg, " , favorites: [],  pdf: "pdfs/1.pdf" },
{ id: 3, title: "Biology for Beginners", author: "Alice Brown", category: "Science", cover_image: "https://covers.openlibrary.org/b/id/10521355-L.jpg", favorites: [],  pdf: "pdfs/1.pdf"},
  { id: 4, title: "Astrophysics Explained", author: "David Green", category: "Science", cover_image: "https://covers.openlibrary.org/b/id/10521375-L.jpg" , favorites: [],  pdf: "pdfs/1.pdf"},
  { id: 5, title: "Organic Chemistry", author: "Chris White", category: "Science", cover_image: "https://covers.openlibrary.org/b/id/10521401-L.jpg", favorites: [],  pdf: "pdfs/1.pdf" },

  // Technology
  { id: 6, title: "Learn JavaScript", author: "Mark Taylor", category: "Technology", cover_image: "https://covers.openlibrary.org/b/id/10521421-L.jpg", favorites: [],  pdf: "pdfs/1.pdf" },
  { id: 7, title: "Mastering Python", author: "Sophia Johnson", category: "Technology", cover_image: "https://covers.openlibrary.org/b/id/10521440-L.jpg", favorites: [],  pdf: "pdfs/1.pdf" },
  { id: 8, title: "AI and Machine Learning", author: "Tom Lee", category: "Technology", cover_image: "https://covers.openlibrary.org/b/id/10521460-L.jpg", favorites: [],  pdf: "pdfs/1.pdf" },
  { id: 9, title: "Web Development", author: "Emma Wilson", category: "Technology", cover_image: "https://covers.openlibrary.org/b/id/10521480-L.jpg" , favorites: [],  pdf: "pdfs/1.pdf"},
  { id: 10, title: "Cybersecurity Basics", author: "Paul Adams", category: "Technology", cover_image: "https://covers.openlibrary.org/b/id/10521500-L.jpg" , favorites: [],  pdf: "pdfs/1.pdf"},

  // Fiction
  { id: 11, title: "The Lost Kingdom", author: "Oliver Stone", category: "Fiction", cover_image: "https://covers.openlibrary.org/b/id/10521520-L.jpg" , favorites: [],  pdf: "pdfs/1.pdf"},
  { id: 12, title: "Dream Chasers", author: "Sophia Martinez", category: "Fiction", cover_image: "https://covers.openlibrary.org/b/id/10521540-L.jpg" , favorites: [],  pdf: "pdfs/1.pdf"},
  { id: 13, title: "Mystery of the Night", author: "Liam Brown", category: "Fiction", cover_image: "https://covers.openlibrary.org/b/id/10521560-L.jpg" , favorites: [],  pdf: "pdfs/1.pdf"},
  { id: 14, title: "Ocean of Secrets", author: "Isabella Clark", category: "Fiction", cover_image: "https://covers.openlibrary.org/b/id/10521580-L.jpg" , favorites: [],  pdf: "pdfs/1.pdf"},
  { id: 15, title: "Beyond the Stars", author: "Ethan Walker", category: "Fiction", cover_image: "https://covers.openlibrary.org/b/id/10521600-L.jpg" , favorites: [],  pdf: "pdfs/1.pdf"},

  // History
  { id: 16, title: "World War II", author: "Henry Adams", category: "History", cover_image: "https://covers.openlibrary.org/b/id/10521620-L.jpg" },
  { id: 17, title: "Ancient Civilizations", author: "Laura Johnson", category: "History", cover_image: "https://covers.openlibrary.org/b/id/10521640-L.jpg" , favorites: [],  pdf: "pdfs/1.pdf"},
  { id: 18, title: "History of Africa", author: "Samuel Okoro", category: "History", cover_image: "https://covers.openlibrary.org/b/id/10521660-L.jpg" , favorites: [],  pdf: "pdfs/1.pdf"},
  { id: 19, title: "Modern Europe", author: "Elena Rossi", category: "History", cover_image: "https://covers.openlibrary.org/b/id/10521680-L.jpg" , favorites: [],  pdf: "pdfs/1.pdf"},
  { id: 20, title: "American Revolution", author: "George Miller", category: "History", cover_image: "https://covers.openlibrary.org/b/id/10521700-L.jpg" , favorites: [],  pdf: "pdfs/1.pdf"},

  // Business
  { id: 21, title: "Startup 101", author: "Brian Kim", category: "Business", cover_image: "https://covers.openlibrary.org/b/id/10521720-L.jpg", favorites: [],  pdf: "pdfs/1.pdf" },
  { id: 22, title: "Finance for Beginners", author: "Natalie Wong", category: "Business", cover_image: "https://covers.openlibrary.org/b/id/10521740-L.jpg" , favorites: [],  pdf: "pdfs/1.pdf"},
  { id: 23, title: "Marketing Secrets", author: "Alex Carter", category: "Business", cover_image: "https://covers.openlibrary.org/b/id/10521760-L.jpg" , favorites: [],  pdf: "pdfs/1.pdf"},
  { id: 24, title: "Leadership Essentials", author: "Grace Thompson", category: "Business", cover_image: "https://covers.openlibrary.org/b/id/10521780-L.jpg" , favorites: [],  pdf: "pdfs/1.pdf"},
  { id: 25, title: "Global Economy", author: "Daniel Lopez", category: "Business", cover_image: "https://covers.openlibrary.org/b/id/10521800-L.jpg" , favorites: [],  pdf: "pdfs/1.pdf"},

  // Self-Help
  { id: 26, title: "The Power of Habit", author: "Charles Duhigg", category: "Self-Help", cover_image: "https://covers.openlibrary.org/b/id/10521820-L.jpg" , favorites: [],  pdf: "pdfs/1.pdf"},
  { id: 27, title: "Atomic Habits", author: "James Clear", category: "Self-Help", cover_image: "https://covers.openlibrary.org/b/id/10521840-L.jpg" , favorites: [],  pdf: "pdfs/1.pdf"},
  { id: 28, title: "Think and Grow Rich", author: "Napoleon Hill", category: "Self-Help", cover_image: "https://covers.openlibrary.org/b/id/10521860-L.jpg" , favorites: [],  pdf: "pdfs/1.pdf"},
  { id: 29, title: "The 7 Habits of Highly Effective People", author: "Stephen Covey", category: "Self-Help", cover_image: "https://covers.openlibrary.org/b/id/10521880-L.jpg" , favorites: [],  pdf: "pdfs/1.pdf"},
  { id: 30, title: "Mindset: The New Psychology", author: "Carol Dweck", category: "Self-Help", cover_image: "https://covers.openlibrary.org/b/id/10521900-L.jpg" , favorites: [],  pdf: "pdfs/1.pdf"},
];




// ================== AUTH ==================
// Signup
app.post("/api/signup", (req, res) => {
  const { name, email, password } = req.body;
  if (!name || !email || !password) return res.status(400).json({ message: "All fields are required" });

  const exists = users.find(u => u.email === email);
  if (exists) return res.status(400).json({ message: "User already exists" });

  const newUser = { id: users.length + 1, name, email, password, favorites: [] };
  users.push(newUser);
  res.json({ message: "Signup successful", user: newUser });
});

// Login
app.post("/api/login", (req, res) => {
  const { email, password } = req.body;
  const user = users.find(u => u.email === email && u.password === password);
  if (!user) return res.status(401).json({ message: "Invalid credentials" });

  res.json({
    message: "Login successful",
    user: { id: user.id, name: user.name, email: user.email, role: user.role }
  });
});

// ================== FAVORITES ==================
// POST add favorite
app.post("/api/favorites/add", (req, res) => {
  const { userId, bookId } = req.body;
  const user = users.find(u => u.id === Number(userId));
  const book = books.find(b => b.id === Number(bookId));

  if (!user) return res.status(404).json({ message: "User not found" });
  if (!book) return res.status(404).json({ message: "Book not found" });

  if (!user.favorites) user.favorites = [];
  const alreadyFav = user.favorites.some(f => f.id === book.id);
  if (alreadyFav) return res.status(400).json({ message: "Book already in favorites" });

  user.favorites.push(book);
  res.json({ message: "Book added to favorites", favorites: user.favorites });
});


// ================== BOOKS ==================
// All books
app.get("/api/books", (req, res) => res.json(books));

// Book by ID
app.get("/api/books/:id", (req, res) => {
  const book = books.find(b => b.id === Number(req.params.id));
  if (!book) return res.status(404).json({ message: "Book not found" });
  res.json(book);
});

// Books by category
app.get("/api/books/category/:category", (req, res) => {
  const categoryBooks = books.filter(b => b.category.toLowerCase() === req.params.category.toLowerCase());
  res.json(categoryBooks);
});

// ================== DOWNLOAD PDF ==================
app.get("/api/download-pdf/:bookId", (req, res) => {
  const bookId = req.params.bookId;
  const pdfPath = path.join(__dirname, "pdf", `${bookId}.pdf`);

  if (fs.existsSync(pdfPath)) {
    res.setHeader("Content-Disposition", `attachment; filename="${bookId}.pdf"`);
    res.setHeader("Content-Type", "application/pdf");
    fs.createReadStream(pdfPath).pipe(res);
  } else {
    res.status(404).send("PDF not found");
  }
});

// ================== START SERVER ==================
app.listen(PORT, () => {
  console.log(`📚 E-Library API running on http://localhost:${PORT}`);
});
