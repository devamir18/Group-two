import { useParams } from "react-router-dom";

const favoriteBooks = [
  { id: 1, title: "Physics Basics", description: "Intro to Physics concepts." },
  { id: 2, title: "React for Beginners", description: "Learn React step by step." },
  { id: 3, title: "Modern Web Design", description: "Designing responsive apps." }
];

export default function FavoriteDetails() {
  const { id } = useParams(); // get id from URL
  const book = favoriteBooks.find(b => b.id === parseInt(id));

  if (!book) return <p>Book not found</p>;

  return (
    <div>
      <h1>{book.title}</h1>
      <p>{book.description}</p>
    </div>
  );
}
