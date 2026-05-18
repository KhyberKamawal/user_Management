import { useState } from "react";
import UserForm from "./components/UserForm";
import UserList from "./components/UserList";
import "./app.css";
function App() {
  const [refresh, setRefresh] = useState(false);

  const refreshUsers = () => {
    setRefresh(!refresh);
  };

  return (
    <div style={{ padding: "30px", fontFamily: "Arial" }}>
      <h1>User Management System</h1>
      <UserForm refreshUsers={refreshUsers} />
      <UserList refreshTrigger={refresh} />
    </div>
  );
}

export default App;
