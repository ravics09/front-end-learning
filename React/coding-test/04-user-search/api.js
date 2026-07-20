import axios from "axios";

const BASE = "https://jsonplaceholder.typicode.com";

export async function fetchUsers({ signal }) {
  const { data } = await axios.get(`${BASE}/users`, { signal });
  return data;
}
