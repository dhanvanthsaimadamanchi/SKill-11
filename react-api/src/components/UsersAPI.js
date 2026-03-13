import axios from "axios";
import { useEffect, useState } from "react";

function UsersAPI() {
  const [users, setUsers] = useState([]);

  useEffect(() => {
    axios.get("https://jsonplaceholder.typicode.com/users")
      .then(res => setUsers(res.data));
  }, []);

  return (
    <div>
      <h2>Users API</h2>
      {users.map(u => (
        <p key={u.id}>{u.name} — {u.email}</p>
      ))}
    </div>
  );
}

export default UsersAPI;