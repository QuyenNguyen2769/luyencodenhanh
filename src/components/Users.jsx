import { useEffect, useState } from "react";

function Users() {

  const [users, setUsers] = useState([]);

  useEffect(() => {
    //fetch("https://jsonplaceholder.typicode.com/users")
      //.then(response => response.json())
      //.then(data => setUsers(data));
      
      //async await
      const fetchUsers = async () => {
        const response = await fetch("https://jsonplaceholder.typicode.com/users");
        const data = await response.json();
        setUsers(data);
      };
    fetchUsers ();
    }, []);


  return (
    <div>
      <h2>User List</h2>

      {users.map(user => (
        <div key={user.id}>
          <p>Name: {user.name}</p>
          <p>Email: {user.email}</p>
        </div>
      ))}

    </div>
  );
}

export default Users;