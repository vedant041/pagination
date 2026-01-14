import Navbar from "../components/Navbar";
import PaginatedList from "../components/PaginationList";
import useFetch from "../customHooks/useFtech";
import { useState } from "react";

export default function Users() {
  const { data, loading, error } = useFetch(
    "https://jsonplaceholder.typicode.com/users"
  );

  const [uiUsers, setUiUsers] = useState("");
  const [addedUsers, setAddedUsers] = useState([]);

  if (loading) return <p className="p-6">Loading...</p>;
  if (error) return <p className="p-6">Something went wrong</p>;

  const handleAddUser = () => {
    if (!uiUsers.trim()) return;

    setAddedUsers((prev) => [
      ...prev,
      {
        id: Date.now(),
        name: uiUsers.trim(),
      },
    ]);

    setUiUsers("");
  };

  const allUsers = [...data, ...addedUsers];

  return (
    <div className="min-h-screen bg-slate-100">
      <Navbar />

      <div className="flex justify-center mt-10 px-4">
        <div className="w-full max-w-lg bg-white rounded-xl shadow-sm p-6">
          <h2 className="text-lg font-semibold mb-4 text-center">
            Users List
          </h2>

          <div className="flex gap-2 mb-5">
            <input
              type="text"
              value={uiUsers}
              onChange={(e) => setUiUsers(e.target.value)}
              placeholder="Enter user name"
              className="flex-1 border rounded-md px-3 py-2 text-sm focus:outline-none focus:ring-1 focus:ring-emerald-500"
            />

            <button
              onClick={handleAddUser}
              disabled={!uiUsers.trim()}
              className="px-4 py-2 bg-emerald-600 text-white text-sm rounded-md disabled:opacity-40"
            >
              Add
            </button>
          </div>

          <PaginatedList items={allUsers} />
        </div>
      </div>
    </div>
  );
}
