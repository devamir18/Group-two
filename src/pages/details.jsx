import { useParams } from "react-router-dom";
import { useEffect, useState } from "react";

export default function BookDetails() {
  const { id } = useParams();
  const [book, setBook] = useState(null);

  useEffect(() => {
    fetch(`http://localhost:5000/api/books/${id}`)
      .then((res) => res.json())
      .then((data) => setBook(data))
      .catch((err) => console.error(err));
  }, [id]);

  if (!book) return <p>Loading book details...</p>;

  return (
    <div className="w-full max-w-5xl mt-5 p-4 md:float-right bg-red-0">
      <h1 className="text-3xl font-bold mb-4">{book.title}</h1>
      <p className="text-gray-700 mb-2"><strong>{book.author}</strong> {book.author}</p>
      <p className="text-gray-700 mb-2"><strong>{book.category}</strong> {book.category}</p>
      <img
        src={book.cover_image || "https://placehold.co/200x300?text=No+Image"}
        alt={book.title}
        className="w-64 h-96 object-cover mb-4"
      />
      <p className="text-gray-600 mb-4">{book.description || "No description available."}</p>
      {book.pdf && (
        <a
          href={`http://localhost:5000/api/download-pdf/${book.id}`}
          target="_blank"
          rel="noopener noreferrer"
          className="px-4 py-2 bg-blue-600 text-white rounded hover:bg-blue-700"
        >
          Download PDF
        </a>
      )}
    </div>
  );
}
