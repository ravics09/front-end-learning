import { useQuery } from "@tanstack/react-query";
import axios from "axios";

const fetchUsers = async ({ signal }) => {
  const { data } = await axios.get("https://jsonplaceholder.typicode.com/users", { signal });
  return data;
};

// The "after": the same feature, but caching, deduping, retries, background
// refetch, and cancellation are handled by the library.
export default function TanStackVersion() {
  const { data, isPending, isError, error } = useQuery({
    queryKey: ["users"],
    queryFn: fetchUsers,
  });

  if (isPending) return <p>Loading…</p>;
  if (isError) return <p role="alert">{error.message}</p>;
  return <ul>{data.map((u) => <li key={u.id}>{u.name}</li>)}</ul>;
}
