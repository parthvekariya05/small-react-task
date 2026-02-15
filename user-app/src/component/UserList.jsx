import React, { useEffect, useState } from "react";

function UserList() {
  const [users, setUsers] = useState([]);
  const [serch, setSearch] = useState("");

  useEffect(() => {
    fetch("https://jsonplaceholder.typicode.com/users")
      .then((res) => {
        if (!res.ok) {
          throw new Error("Network response was not ok");
        }
        return res.json()})
      .then((data) => setUsers(data))
      .catch((err) => console.log(err));
  }, []);

    const filteruser= users.filter((user) => {
      return user.name.toLowerCase().includes(serch.toLowerCase());
    });

  return (
    <div className="row">
      <h2>User List</h2>
         <div className="search-container">
                <input
                    type="text"                    
                    placeholder="Search mobile by name..."
                    value={serch}
                    onChange={(e) => setSearch(e.target.value)}
                />
            </div>

      {filteruser.map((user) => (
        <div key={user.id} className="user-card border border-2 col-3" >
          <p>{user.name}</p>
          <p>{user.username}</p>
          <p> {user.email}</p>
          <p>{user.address.city}</p>
        </div>
      ))}
    </div>
    
  );
}

export default UserList;
