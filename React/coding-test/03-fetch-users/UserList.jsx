import { useQuery } from "@tanstack/react-query";
import { fetchUsers } from "./api";

export default function UserList() {
  const {
    data: users,
    isPending,
    isError,
    error,
    refetch,
    isFetching,
  } = useQuery({
    queryKey: ["users"],
    queryFn: fetchUsers,
  });

  if (isPending) return <p>Loading users…</p>;

  if (isError) {
    return (
      <div role="alert">
        <p>Failed to load users: {error.message}</p>
        <button onClick={() => refetch()}>Retry</button>
      </div>
    );
  }

  if (users.length === 0) return <p>No users found.</p>;

  return (
    <div>
      {isFetching && <span aria-live="polite">Refreshing…</span>}
      <ul>
        {users.map((u) => (
          <li key={u.id}>
            {u.name} — {u.email}
          </li>
        ))}
      </ul>
    </div>
  );
}
