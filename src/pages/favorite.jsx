// favorites.jsx// your API to get user favorites
import { useState, useEffect } from "react";

export default function Favorites() {
  const [favorites, setFavorites] = useState([]);

  useEffect(() => {
    const user = JSON.parse(localStorage.getItem("user"));
    if (!user) return;
    setFavorites(user.favorites || []);
  }, []);

  if (favorites.length === 0) return <p>No favorites yet!</p>;

  return (
    <div className="max-w-5xl m-auto h-145 mt-3 md:float-right px-14 ">
      <h1 className="text-3xl font-serif text-center text-gray-600 mb-6">My Favorites</h1>
      <div className="grid gap-6 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 shadow-2xl">
        {favorites.map(book => (
          <div key={book.id} className="bg-gray-100 rounded-xl shadow p-4">
            <img src={book.cover_image} alt={book.title} className="h-48 w-full object-cover" />
            <h2 className="font-semibold mt-2">{book.title}</h2>
            <p className="text-gray-500 text-sm">{book.author}</p>
          </div>
        ))} 
      </div>
    </div>
  );
}
