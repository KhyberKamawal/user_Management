import { useEffect, useState } from "react";
import API from "../api";
import "./userList.css";

export default function UserList({ refreshTrigger }) {
  const [users, setUsers] = useState([]);

  const fetchUsers = async () => {
    const res = await API.get("/");
    setUsers(res.data);
  };

  useEffect(() => {
    fetchUsers();
  }, [refreshTrigger]);

  const deleteUser = async (id) => {
    await API.delete(`/${id}`);
    fetchUsers();
  };

  return (
    <div className="user-list">
      <h2>All Users</h2>

      <table>
        <thead>
          <tr>
            <th>Name</th>
            <th>Email</th>
            <th>Action</th>
          </tr>
        </thead>

        <tbody>
          {users.map((u) => (
            <tr key={u._id}>
              <td>{u.name}</td>
              <td>{u.email}</td>
              <td>
                <button onClick={() => deleteUser(u._id)}>Delete</button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
