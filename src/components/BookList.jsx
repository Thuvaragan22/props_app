import BookCard from "./BookCard";

export default function BookList({ books }) {
  return (
    <div className="flex gap-6 justify-center mt-8 flex-wrap">
      {books.map((book, index) => (
        <BookCard
          key={index}
          title={book.title}
          author={book.author}
          description={book.description}
        />
      ))}
    </div>
  );
}
