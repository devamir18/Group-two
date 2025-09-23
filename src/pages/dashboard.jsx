import React, { useState, useEffect } from "react";
import { Link, useNavigate } from "react-router-dom";


   const API_KEY = 'AIzaSyC81q4-Opzzw2NqAhlpKYmKHEX3KFACAAg';
          //  AIzaSyD2SNu9tTnUFw3YVwTtDnAULWUYSVHbmHo
export default function Dashboard({ darkMode, setDarkMode }) { 
  const [books, setBooks] = useState([]);
  const [search, setSearch] = useState("");
   const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [selectedCategory, setSelectedCategory] = useState("All"); 

  const navigate = useNavigate();

  // Fetch books from backend
  // useEffect(() => {
  //   fetch("http://localhost:5000/api/books")
  //     .then((res) => res.json())
  //     .then((data) => setBooks(data))
  //     .catch((err) => console.error("Error fetching books:", err));
  // }, []);
          
    useEffect(() => {
    const fetchBooks = async () => {
      try {
        const query = 'fiction'; // You can change this to any search term
        const response = await fetch(`https://www.googleapis.com/books/v1/volumes?q=${query}&maxResults=20&key=${API_KEY}`);
        
        if (!response.ok) {
          throw new Error('Network response was not ok');
        }
        
        const data = await response.json();
        
        // Map the API data to a format that your BookCard component can use
        const bookData = data.items.map(item => ({
          id: item.id,
          title: item.volumeInfo.title,
          author: item.volumeInfo.authors ? item.volumeInfo.authors.join(', ') : 'Unknown Author',
          cover: item.volumeInfo.imageLinks ? item.volumeInfo.imageLinks.thumbnail : null,
          category: item.volumeInfo.categories ? item.volumeInfo.categories[0] : 'Uncategorized',
        }));
        
        setBooks(bookData);
      } catch (err) {
        setError(err.message);
      } finally {
        setLoading(false);
      }
    };

    fetchBooks();
  }, []);

  if (loading) return <div className="text-center mt-20">Loading real books...</div>;
  if (error) return <div className="text-center mt-20">Error fetching books: {error}</div>;

  // Handle adding a book to favorites
  const handleAddFavorites = (book) => {
  // 1️⃣ Get current user
  const user = JSON.parse(localStorage.getItem("user"));
  if (!user) return alert("User not logged in");

  // 2️⃣ Avoid duplicates
  const alreadyFav = user.favorites?.some(f => f.id === book.id);
  if (alreadyFav) return alert("Book already in favorites");

  // 3️⃣ Add book to favorites
  user.favorites = [...(user.favorites || []), book];

  // 4️⃣ Update current user in localStorage
  localStorage.setItem("user", JSON.stringify(user));

  // 5️⃣ Update full users list
  const users = JSON.parse(localStorage.getItem("users")) || [];
  const updatedUsers = users.map(u => u.id === user.id ? user : u);
  localStorage.setItem("users", JSON.stringify(updatedUsers));

  alert("Book added to favorites!");
};

  // Handle adding to recently viewed
  const handleViewBook = (book) => {
    let recent = JSON.parse(localStorage.getItem("recentlyViewed")) || [];
    recent = recent.filter((b) => b.id !== book.id);
    recent.unshift(book);
    recent = recent.slice(0, 5);
    localStorage.setItem("recentlyViewed", JSON.stringify(recent));
    navigate(`/book/${book.id}`);
  };

  // Render filtered books
  const renderCategory = () => {
    const query = search.toLowerCase().trim();

    const filtered = books.filter((book) => {
      const matchesCategory =
        selectedCategory === "All"
          ? true
          : book.category.toLowerCase() === selectedCategory.toLowerCase();

      const matchesSearch =
        query === "" ||
        book.title.toLowerCase().includes(query) ||
        book.author.toLowerCase().includes(query);

      return matchesCategory && matchesSearch;
    });

    if (filtered.length === 0) {
      return (
        <p className="text-gray-500 px-10">
          No books available in this category.
        </p>
      );
    }

    return (
      <div className="container grid grid-cols-1 p-2 md:grid-cols-3 gap-4 mt-2">
        {filtered.map((book) => (
          <div
            key={book.id}
            className={`rounded-xl p-4 shadow-xl text-gray-900 hover:shadow-lg transition  `}
          >
            <img
              src={
                book.cover ||
                "https://covers.openlibrary.org/b/id/10521205-L.jpg"
              }
              alt={book.title}
              className="w-full h-48 object-cover rounded-lg "
            />

            <h3 className={`${darkMode ? "text-gray-300" : "text-gray-700"} mt-2 text-x font-bold font-serif`}> 
              {book.title}
            </h3>
            <p className={`${darkMode ? "text-gray-300" : "text-gray-700"} mt-1`}>{book.author}</p>
            <p className="text-gray-500 mt-1">{book.description}</p>

            <div className="flex justify-between items-center mt-4">
              <a
                href={`http://localhost:5000/api/download-pdf/${book.id}`}
                target="_blank"
                rel="noopener noreferrer"
                className="px-4 py-2 rounded border-1 border-slate-300 font-bold text-slate-900 bg-white hover:bg-gray-100 hover:scale-105 transition-transform"
              >
                Download
              </a>

              <button
                onClick={() => handleAddFavorites(book)}
                className="px-4 py-2 bg-blue-600 text-white font-bold text-sm rounded hover:scale-105 transition-transform"
              >
                Add to Favorites
              </button>
            </div>

            <div className="mt-2">
              <Link to={`/book/${book.id}`} onClick={() => handleViewBook(book)}>
                <button className={` font-semibold hover:scale-105   ${darkMode ? "text-white" : "text-gray-700"}`}>
                 
                  View
                </button>
              </Link>
            </div>
          </div>
        ))}
      </div>
    );
  };

  // Categories list
  const categories = ["All", ...new Set(books.map((book) => book.category))];

  return (
    <div
      className={`max-w-6xl h-auto ${
        darkMode ? "bg-gray-900 text-white" : "bg-slate-100 text-gray-900"
      } md:ml-70`}
    >
      {/* Search Bar */}
      <div className="flex px-4 pt-4">
        <input
          type="text"
          value={search}
          placeholder="Search by title or author..."
          onChange={(e) => setSearch(e.target.value)}
          className="w-80 h-10 text-black text-sm bg-gray-200 rounded focus:border-blue-600 focus:ring focus:ring-blue-200 px-4"
        />
      </div>

      {/* Dark Mode Toggle */}
      <div className="float-right flex gap-4 -mt-10 mr-4">
        <button
          type="button"
          onClick={() => setDarkMode(!darkMode)}
          className={`px-4 py-2 rounded flex items-center gap-2 ${
            darkMode ? "bg-gray-700 text-white" : "bg-gray-200 text-black"
          }`}
        >
          {darkMode ? "Light Mode" : "Dark Mode"}
        </button>
      </div>

      <hr className="w-full text-gray-200 mt-2" />

      {/* Category Buttons */}
      <div className="flex gap-4 px-6 mt-6 flex-wrap">
        {categories.map((cat) => (
          <button
            key={cat}
            onClick={() => setSelectedCategory(cat)}
            className={`px-4 py-2 rounded font-semibold transition ${
              selectedCategory === cat
                ? "bg-blue-400 text-white"
                : "bg-gray-200 text-black hover:bg-gray-300"
            }`}
          >
            {cat}
          </button>
        ))}
      </div>

      {/* Books for selected category */}
      <h6 className="px-10 py-8 text-3xl font-semibold font-serif text-amber-500">
        {selectedCategory === "All" ? "All Book" : selectedCategory}
      </h6>
      {renderCategory()}
    </div>
  );
}
