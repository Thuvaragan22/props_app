import BookList from "./components/BookList";

export default function App() {
  const books = [
    {
      title: "Panchali Sabhatham",
      author: "Bharathiyar",
      description:
        "A novel about the serious issues of rape and racial inequality.",
    },
    {
      title: "Tholkaapiyam",
      author: "Tholkaapiyar",
      description:
        "This is world oldest book at the same time its have many tamil history.",
    },
    {
      title: "The Great Gatsby",
      author: "F. Scott Fitzgerald",
      description:
        "A story of the mysteriously wealthy Jay Gatsby and the American Dream.",
    },
  ];

  return (
    <div className="min-h-screen bg-gradient-to-r from-indigo-900 to-purple-900 flex flex-col items-center justify-center">
      <h1 className="text-white text-3xl font-bold mb-6">Book List</h1>
      <BookList books={books} />
    </div>
  );
}
