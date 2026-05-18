import { useState } from "react";
import API from "../api";
import "./userForm.css";

export default function UserForm({ refreshUsers }) {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");

  const handleAdd = async () => {
    if (!name || !email) {
      alert("Please fill all fields");
      return;
    }

    await API.post("/", { name, email });

    setName("");
    setEmail("");
    refreshUsers();
  };

  return (
    <div className="user-form">
      <h2>Add User</h2>

      <input
        type="text"
        placeholder="Name"
        value={name}
        onChange={(e) => setName(e.target.value)}
      />

      <input
        type="email"
        placeholder="Email"
        value={email}
        onChange={(e) => setEmail(e.target.value)}
      />

      <button onClick={handleAdd}>Add User</button>
    </div>
  );
}
