import usePagination from "../customHooks/usePagination";
import UserCard from "./UserCard";

export default function PaginatedList({ items }) {
  const { page, setPage, paginatedData, totalPages } =
    usePagination(items, 3);

  return (
    <div>
      <div className="space-y-3">
        {paginatedData.map((item) => (
          <UserCard key={item.id} user={item} />
        ))}
      </div>

      <div className="flex items-center justify-between mt-6">
        <button
          onClick={() => setPage(page - 1)}
          disabled={page === 1}
          className="px-3 py-1 border rounded-md text-sm disabled:opacity-40"
        >
          Previous
        </button>

        <span className="text-sm text-gray-600">
          Page {page} of {totalPages}
        </span>

        <button
          onClick={() => setPage(page + 1)}
          disabled={page === totalPages}
          className="px-3 py-1 border rounded-md text-sm disabled:opacity-40"
        >
          Next
        </button>
      </div>
    </div>
  );
}
