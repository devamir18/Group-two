import React, { useState, useEffect } from "react";

export default function Dashboard() {
  const [books, setBooks] = useState([]);

  // Fetch books from backend
  useEffect(() => {
    fetch("http://localhost:5000/api/books")
      .then((res) => res.json())
      .then((data) => setBooks(data))
      .catch((err) => console.error("Error fetching books:", err));
  }, []);
                  const [search, setSearch] = useState("");

  // Filter books based on title, author, or keywords
  const filteredBooks = books.filter((book) => {
    const query = search.toLowerCase();
    return (
      book.title.toLowerCase().includes(query) ||
      book.author.toLowerCase().includes(query) ||
      book.keywords.some((k) => k.toLowerCase().includes(query))
    );
  });

  // Function to render books by category
  const renderCategory = (category) => {
    const filtered = books.filter((book) => book.category === category);

    return (
      <div className="container grid grid-cols-1 p-2 md:grid-cols-3 gap-4 mt-2">
        {filtered.length > 0 ? (
          filtered.map((book) => (
            <div
              key={book.id}
              className=" rounded-xl p-4 shadow-xl hover:shadow-lg transition"
            >
              <img
                src={book.cover_image}
                alt={book.title}
                className="w-full h-48 object-cover rounded-lg"
              />
              <h3 className="mt-2 text-xl font-bold">{book.title}</h3>
              <p className="text-gray-700">{book.author}</p>
              <p className="text-gray-500">{book.description}</p>
              <div className="flex-grow">
                <button className="w-25 h-10 rounded bg-blue-600 mt-2 font-bold text-white hover:scale-90">Download</button>
                <svg xmlns="http://www.w3.org/2000/svg" width="56" height="56" viewBox="0 0 56 56" className='size-8 float-right mt-1'><path fill="currentColor" d="M42.238 6.426c4.8 0 7.238 2.34 7.333 6.979l.003.286V42.31c0 4.731-2.34 7.167-7.045 7.262l-.29.003H13.784c-4.777 0-7.259-2.318-7.356-6.977l-.003-.288V13.69c0-4.754 2.386-7.168 7.07-7.262l.29-.003zm-.07 3.773H13.855c-2.268 0-3.57 1.164-3.652 3.448l-.004.232V42.12c0 2.359 1.23 3.598 3.433 3.676l.223.004h28.313c2.245 0 3.547-1.164 3.629-3.448l.004-.232V13.88c0-2.359-1.23-3.598-3.412-3.676zM16.233 34.173l.768 2.364a.25.25 0 0 0 .24.172l2.47-.014a.25.25 0 0 1 .15.452l-2.002 1.477a.25.25 0 0 0-.09.279l.77 2.367a.25.25 0 0 1-.385.278l-2.012-1.46a.25.25 0 0 0-.294 0l-2.012 1.46a.25.25 0 0 1-.385-.279l.768-2.365a.25.25 0 0 0-.09-.28l-2.026-1.477a.25.25 0 0 1 .148-.452l2.5.014a.25.25 0 0 0 .24-.174l.766-2.362a.25.25 0 0 1 .476 0M41.182 36c1.004 0 1.818.895 1.818 2s-.814 2-1.818 2H24.818C23.814 40 23 39.105 23 38s.814-2 1.818-2zM16.233 24.173l.768 2.364a.25.25 0 0 0 .24.172l2.47-.014a.25.25 0 0 1 .15.451l-2.002 1.479a.25.25 0 0 0-.09.277l.77 2.367a.25.25 0 0 1-.385.28l-2.012-1.462a.25.25 0 0 0-.294 0l-2.012 1.462a.25.25 0 0 1-.385-.28l.768-2.365a.25.25 0 0 0-.09-.28l-2.026-1.476a.25.25 0 0 1 .148-.453l2.5.014a.25.25 0 0 0 .24-.174l.766-2.363a.25.25 0 0 1 .476 0M41.182 26c1.004 0 1.818.895 1.818 2s-.814 2-1.818 2H24.818C23.814 30 23 29.105 23 28s.814-2 1.818-2zM16.233 14.173l.768 2.364a.25.25 0 0 0 .24.172l2.47-.014a.25.25 0 0 1 .15.451l-2.002 1.478a.25.25 0 0 0-.09.279l.77 2.367a.25.25 0 0 1-.385.279l-2.012-1.462a.25.25 0 0 0-.294 0l-2.012 1.462a.25.25 0 0 1-.385-.28l.768-2.365a.25.25 0 0 0-.09-.28l-2.026-1.476a.25.25 0 0 1 .148-.453l2.5.014a.25.25 0 0 0 .24-.174l.766-2.363a.25.25 0 0 1 .476 0M41.182 16c1.004 0 1.818.895 1.818 2s-.814 2-1.818 2H24.818C23.814 20 23 19.105 23 18s.814-2 1.818-2z"/></svg>
              </div>
            </div>
          ))
        ) : (
          <p className="text-gray-500">No books available in this category.</p>
        )}
         {filtered.length > 0 ? (
          filtered.map((book) => (
            <div
              key={book.id}
              className=" rounded-xl p-4 shadow-md hover:shadow-lg transition"
            >
              <img
                src={book.cover_image}
                alt={book.title}
                className="w-full h-48 object-cover rounded-lg"
              />
              <h3 className="mt-2 text-xl font-bold">{book.title}</h3>
              <p className="text-gray-700">{book.author}</p>
               <p className="text-gray-500">{book.description}</p>
               <div className="flex-grow">
                <button className="w-25 h-10 rounded bg-blue-600 mt-2 font-bold text-white hover:scale-90">Download</button>
                <svg xmlns="http://www.w3.org/2000/svg" width="56" height="56" viewBox="0 0 56 56" className='size-8 float-right mt-1'><path fill="currentColor" d="M42.238 6.426c4.8 0 7.238 2.34 7.333 6.979l.003.286V42.31c0 4.731-2.34 7.167-7.045 7.262l-.29.003H13.784c-4.777 0-7.259-2.318-7.356-6.977l-.003-.288V13.69c0-4.754 2.386-7.168 7.07-7.262l.29-.003zm-.07 3.773H13.855c-2.268 0-3.57 1.164-3.652 3.448l-.004.232V42.12c0 2.359 1.23 3.598 3.433 3.676l.223.004h28.313c2.245 0 3.547-1.164 3.629-3.448l.004-.232V13.88c0-2.359-1.23-3.598-3.412-3.676zM16.233 34.173l.768 2.364a.25.25 0 0 0 .24.172l2.47-.014a.25.25 0 0 1 .15.452l-2.002 1.477a.25.25 0 0 0-.09.279l.77 2.367a.25.25 0 0 1-.385.278l-2.012-1.46a.25.25 0 0 0-.294 0l-2.012 1.46a.25.25 0 0 1-.385-.279l.768-2.365a.25.25 0 0 0-.09-.28l-2.026-1.477a.25.25 0 0 1 .148-.452l2.5.014a.25.25 0 0 0 .24-.174l.766-2.362a.25.25 0 0 1 .476 0M41.182 36c1.004 0 1.818.895 1.818 2s-.814 2-1.818 2H24.818C23.814 40 23 39.105 23 38s.814-2 1.818-2zM16.233 24.173l.768 2.364a.25.25 0 0 0 .24.172l2.47-.014a.25.25 0 0 1 .15.451l-2.002 1.479a.25.25 0 0 0-.09.277l.77 2.367a.25.25 0 0 1-.385.28l-2.012-1.462a.25.25 0 0 0-.294 0l-2.012 1.462a.25.25 0 0 1-.385-.28l.768-2.365a.25.25 0 0 0-.09-.28l-2.026-1.476a.25.25 0 0 1 .148-.453l2.5.014a.25.25 0 0 0 .24-.174l.766-2.363a.25.25 0 0 1 .476 0M41.182 26c1.004 0 1.818.895 1.818 2s-.814 2-1.818 2H24.818C23.814 30 23 29.105 23 28s.814-2 1.818-2zM16.233 14.173l.768 2.364a.25.25 0 0 0 .24.172l2.47-.014a.25.25 0 0 1 .15.451l-2.002 1.478a.25.25 0 0 0-.09.279l.77 2.367a.25.25 0 0 1-.385.279l-2.012-1.462a.25.25 0 0 0-.294 0l-2.012 1.462a.25.25 0 0 1-.385-.28l.768-2.365a.25.25 0 0 0-.09-.28l-2.026-1.476a.25.25 0 0 1 .148-.453l2.5.014a.25.25 0 0 0 .24-.174l.766-2.363a.25.25 0 0 1 .476 0M41.182 16c1.004 0 1.818.895 1.818 2s-.814 2-1.818 2H24.818C23.814 20 23 19.105 23 18s.814-2 1.818-2z"/></svg>
              </div>
            </div>
          ))
        ) : (
          <p className="text-gray-500">No books available in this category.</p>
        )}
         {filtered.length > 0 ? (
          filtered.map((book) => (
            <div
              key={book.id}
              className=" rounded-xl p-4 shadow-md hover:shadow-lg transition"
            >
              <img
                src={book.cover_image}
                alt={book.title}
                className="w-full h-48 object-cover rounded-lg"
              />
              <h3 className="mt-2 text-xl font-bold">{book.title}</h3>
              <p className="text-gray-700">{book.author}</p>
               <p className="text-gray-500">{book.description}</p>
               <div className="flex-grow">
                <button className="w-25 h-10 rounded bg-blue-600 mt-2 font-bold text-white hover:scale-90">Download</button>
                <svg xmlns="http://www.w3.org/2000/svg" width="56" height="56" viewBox="0 0 56 56" className='size-8 float-right mt-1'><path fill="currentColor" d="M42.238 6.426c4.8 0 7.238 2.34 7.333 6.979l.003.286V42.31c0 4.731-2.34 7.167-7.045 7.262l-.29.003H13.784c-4.777 0-7.259-2.318-7.356-6.977l-.003-.288V13.69c0-4.754 2.386-7.168 7.07-7.262l.29-.003zm-.07 3.773H13.855c-2.268 0-3.57 1.164-3.652 3.448l-.004.232V42.12c0 2.359 1.23 3.598 3.433 3.676l.223.004h28.313c2.245 0 3.547-1.164 3.629-3.448l.004-.232V13.88c0-2.359-1.23-3.598-3.412-3.676zM16.233 34.173l.768 2.364a.25.25 0 0 0 .24.172l2.47-.014a.25.25 0 0 1 .15.452l-2.002 1.477a.25.25 0 0 0-.09.279l.77 2.367a.25.25 0 0 1-.385.278l-2.012-1.46a.25.25 0 0 0-.294 0l-2.012 1.46a.25.25 0 0 1-.385-.279l.768-2.365a.25.25 0 0 0-.09-.28l-2.026-1.477a.25.25 0 0 1 .148-.452l2.5.014a.25.25 0 0 0 .24-.174l.766-2.362a.25.25 0 0 1 .476 0M41.182 36c1.004 0 1.818.895 1.818 2s-.814 2-1.818 2H24.818C23.814 40 23 39.105 23 38s.814-2 1.818-2zM16.233 24.173l.768 2.364a.25.25 0 0 0 .24.172l2.47-.014a.25.25 0 0 1 .15.451l-2.002 1.479a.25.25 0 0 0-.09.277l.77 2.367a.25.25 0 0 1-.385.28l-2.012-1.462a.25.25 0 0 0-.294 0l-2.012 1.462a.25.25 0 0 1-.385-.28l.768-2.365a.25.25 0 0 0-.09-.28l-2.026-1.476a.25.25 0 0 1 .148-.453l2.5.014a.25.25 0 0 0 .24-.174l.766-2.363a.25.25 0 0 1 .476 0M41.182 26c1.004 0 1.818.895 1.818 2s-.814 2-1.818 2H24.818C23.814 30 23 29.105 23 28s.814-2 1.818-2zM16.233 14.173l.768 2.364a.25.25 0 0 0 .24.172l2.47-.014a.25.25 0 0 1 .15.451l-2.002 1.478a.25.25 0 0 0-.09.279l.77 2.367a.25.25 0 0 1-.385.279l-2.012-1.462a.25.25 0 0 0-.294 0l-2.012 1.462a.25.25 0 0 1-.385-.28l.768-2.365a.25.25 0 0 0-.09-.28l-2.026-1.476a.25.25 0 0 1 .148-.453l2.5.014a.25.25 0 0 0 .24-.174l.766-2.363a.25.25 0 0 1 .476 0M41.182 16c1.004 0 1.818.895 1.818 2s-.814 2-1.818 2H24.818C23.814 20 23 19.105 23 18s.814-2 1.818-2z"/></svg>
              </div>
            </div>
          ))
        ) : (
          <p className="text-gray-500">No books available in this category.</p>
        )}
        
      </div>
      
    );
  };

  // ✅ main return of Home
  return (
    <div className="max-w-6xl h-auto bg-white md:ml-70">
      {/* Search Bar */}
      <div className="flex">
        <input
          type="text"
          placeholder="Search"
           onChange={(e) => setSearch(e.target.value)}
          className="w-75 h-10 text-black text-sm  mt-4 bg-gray-300 rounded-3xl focus:border-blue-600 focus:ring focus:ring-blue-200 md:ml-2 px-4"
        />
      </div>
      <div className="float-right flex gap-4 -mt-8">
        <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24"><g fill="currentColor" fill-opacity="0"><path d="M15.22 6.03l2.53 -1.94l-3.19 -0.09l-1.06 -3l-1.06 3l-3.19 0.09l2.53 1.94l-0.91 3.06l2.63 -1.81l2.63 1.81l-0.91 -3.06Z"><animate fill="freeze" attributeName="fill-opacity" begin="0.7s" dur="0.4s" values="0;1"/></path><path d="M19.61 12.25l1.64 -1.25l-2.06 -0.05l-0.69 -1.95l-0.69 1.95l-2.06 0.05l1.64 1.25l-0.59 1.98l1.7 -1.17l1.7 1.17l-0.59 -1.98Z"><animate fill="freeze" attributeName="fill-opacity" begin="1.1s" dur="0.4s" values="0;1"/></path></g><path fill="none" stroke="currentColor" stroke-dasharray="56" stroke-dashoffset="56" stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M7 6c0 6.08 4.92 11 11 11c0.53 0 1.05 -0.04 1.56 -0.11c-1.61 2.47 -4.39 4.11 -7.56 4.11c-4.97 0 -9 -4.03 -9 -9c0 -3.17 1.64 -5.95 4.11 -7.56c-0.07 0.51 -0.11 1.03 -0.11 1.56Z"><animate fill="freeze" attributeName="stroke-dashoffset" dur="0.6s" values="56;0"/></path></svg>
        <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" className="size-6 text-gray-700"><path fill="currentColor" d="M21 19v1H3v-1l2-2v-6c0-3.1 2.03-5.83 5-6.71V4a2 2 0 0 1 2-2a2 2 0 0 1 2 2v.29c2.97.88 5 3.61 5 6.71v6zm-7 2a2 2 0 0 1-2 2a2 2 0 0 1-2-2"/></svg>
      </div>

      <hr className="w-full text-gray-300 mt-2" />
      {/* div */}
      <div className="w-full h-110 bg-gray-100 mt-4 ">
        <div className="p-6">
  <h2 className="text-2xl font-bold mb-4">Featured Books</h2>
  <div className="flex overflow-x-auto gap-14 pb-2">
    {/* Book Card 1 */}
    <div className="flex-shrink-0 w-70 bg-white rounded-lg shadow hover:scale-105 transition-transform duration-300">
      <img src="https://placehold.co/200x300?text=Book+1" alt="Book 1" className="w-full h-56 object-cover rounded-t-lg"/>
      <div className="p-2">
        <h3 className="font-semibold text-sm">Book Title 1</h3>
        <p className="text-xs text-gray-500">Author Name</p>
      </div>
    </div>

    {/* Book Card 2 */}
    <div className="flex-shrink-0 w-70 bg-white rounded-lg shadow hover:scale-105 transition-transform duration-300">
      <img src="https://placehold.co/200x300?text=Book+2" alt="Book 2" className="w-full h-56 object-cover rounded-t-lg"/>
      <div className="p-2">
        <h3 className="font-semibold text-sm">Book Title 2</h3>
        <p className="text-xs text-gray-500">Author Name</p>
      </div>
    </div>

    {/* Book Card 3 */}
    <div className="flex-shrink-0 w-70 bg-white rounded-lg shadow hover:scale-105 transition-transform duration-300">
      <img src="https://placehold.co/200x300?text=Book+3" alt="Book 3" className="w-full h-56 object-cover rounded-t-lg"/>
      <div className="p-2">
        <h3 className="font-semibold text-sm">Book Title 3</h3>
        <p className="text-xs text-gray-500">Author Name</p>
      </div>
    </div>
    {/* Add more book cards as needed */}
  </div>
</div>

      </div>

      {/* Categories */}
      <h2 className="px-10 py-8 text-4xl font-bold font-serif">Science</h2>
      {renderCategory("Science")}

      <h2 className="px-10 py-8 text-4xl font-bold font-serif">Tech</h2>
      {renderCategory("Tech")}

      <h2 className="px-10 py-8 text-4xl font-bold font-serif">Business</h2>
      {renderCategory("Business")}

      <h2 className="px-10 py-8 text-4xl font-bold font-serif">Art</h2>
      {renderCategory("Art")}

      <h2 className="px-10 py-8 text-4xl font-bold font-serif">Novels</h2>
      {renderCategory("Novels")}
    </div>
  );
}
