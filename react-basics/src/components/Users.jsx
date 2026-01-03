import axios from "axios";
import { useState } from "react";
import React from "react";

function Users() {
  async function getUser() {
    try {
      const res = await axios.get(
        "https://jsonplaceholder.typicode.com/users/1"
      );
      console.log(res.data);
    } catch (err) {
      console.log(err);
    }
  }
  const [user, setUser] = useState();
  return <button onClick={getUser}>Users</button>;
}

export default Users;
