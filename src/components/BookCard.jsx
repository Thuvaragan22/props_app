export default function BookCard({ title, author, description }) {
  return (
    <div className="bg-pink-100 rounded-lg p-4 w-64 shadow-md hover:scale-105 transition">
      <h3 className="text-lg font-bold text-gray-900">{title}</h3>
      <p className="text-sm font-semibold text-gray-700 mt-1">
        Author: {author}
      </p>
      <p className="text-sm text-gray-600 mt-2">
        {description}
      </p>
    </div>
  );
}
