import { useEffect, useState } from "react";
import UserList from "./components/UserList";

function App() {
  const [users, setUsers] = useState([]);
  const [loading, setLoading] = useState(true); // 👈 loading state

  useEffect(() => {
    fetch("https://jsonplaceholder.typicode.com/users")
      .then(res => res.json())
      .then(data => {
        setUsers(data);
        setLoading(false); // 👈 data aane ke baad loading off
      });
  }, []);

  return (
    <div className="app">
      <h1>USER LIST</h1>

      {loading ? <div className="loader"></div> : <UserList users={users} />}
    </div>
  );
}

export default App;
