import { useState } from "react";
import AddUser from "./AddUser";
import UserList from "./UserList";

function App() {
 const [refresh, setRefresh] = useState(false);

  const handleUserAdded = () => {
    // Toggle refresh value to reload list
    setRefresh((prev) => !prev);
  };

  return (
    <div style={{ padding: "20px" }}>
      <h1>MongoDB CRUD</h1>
      <AddUser onUserAdded={handleUserAdded} />
      <hr />
      <UserList refresh={refresh} />
    </div>
  );
}

export default App;
