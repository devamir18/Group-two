// src/pages/recentlyviewed.jsx
import React from "react";

export default function RecentlyViewed() {
  const recentItems = JSON.parse(localStorage.getItem("recentlyViewed")) || [];

  return (
    <div className="p-6 max-w-4xl float-right">
      {recentItems.length > 0 ? (
        <div className="grid gap-6 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4">
          {recentItems.map((book) => (
            <div
              key={book.id}
              className="bg-gray-100 rounded-xl shadow hover:shadow-lg overflow-hidden"
            >
              <img
                src={book.cover_image || "https://placehold.co/200x300?text=No+Image"}
                alt={book.title}
                className="h-48 w-full object-cover"
              />
              <div className="p-4">
                <h2 className="font-semibold text-lg">{book.title}</h2>
                <p className="text-gray-500 text-sm">{book.author}</p>
              </div>
            </div>
          ))}
        </div>
      ) : (
        <p className="text-gray-500">You haven't viewed any books yet.</p>
      )}
    </div>
  );
}
