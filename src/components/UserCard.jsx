export default function UserCard({ user }) {
  return (
    <div className="flex items-center gap-3 p-4 rounded-lg border bg-white hover:shadow-sm transition">
      <div className="h-10 w-10 flex items-center justify-center rounded-full bg-emerald-600 text-white font-semibold">
        {user.name.charAt(0)}
      </div>

      <span className="text-gray-800 font-medium">
        {user.name}
      </span>
    </div>
  );
}
