"use client";

type Props = {
  search: string;
  setSearch: (v: string) => void;
  category: string;
  setCategory: (v: string) => void;
  sort: string;
  setSort: (v: string) => void;
  categories: string[];
};

export default function FilterBar({
  search,
  setSearch,
  category,
  setCategory,
  sort,
  setSort,
  categories,
}: Props) {
  return (
    <div className="
      flex flex-col md:flex-row gap-4 items-center
      bg-white rounded-2xl shadow-lg
      p-4 md:p-6
    ">
      {/* Search */}
      <div className="flex-1 w-full">
        <input
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          placeholder="🔍 Search products..."
          className="
            w-full px-4 py-3 rounded-xl
            border border-gray-200
            focus:outline-none focus:ring-2 focus:ring-indigo-500
            text-gray-700
          "
        />
      </div>

      {/* Category */}
      <div className="w-full md:w-[180px]">
        <select
          value={category}
          onChange={(e) => setCategory(e.target.value)}
          className="
            w-full px-4 py-3 rounded-xl
            border border-gray-200
            focus:outline-none focus:ring-2 focus:ring-indigo-500
            text-gray-700
            bg-white
          "
        >
          <option value="">All Categories</option>
          {categories.map((c) => (
            <option key={c} value={c}>
              {c}
            </option>
          ))}
        </select>
      </div>

      {/* Sort */}
      <div className="w-full md:w-[180px]">
        <select
          value={sort}
          onChange={(e) => setSort(e.target.value)}
          className="
            w-full px-4 py-3 rounded-xl
            border border-gray-200
            focus:outline-none focus:ring-2 focus:ring-indigo-500
            text-gray-700
            bg-white
          "
        >
          <option value="">Sort by</option>
          <option value="low">Price: Low → High</option>
          <option value="high">Price: High → Low</option>
        </select>
      </div>
    </div>
  );
}
