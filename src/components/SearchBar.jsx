export default function SearchBar({ search, setSearch }) {
  return (
    <input
      type="text"
      placeholder="Поиск рецептов..."
      className="w-full p-2 border rounded-md"
      value={search}
      onChange={(e) => setSearch(e.target.value)}
    />
  );
}
