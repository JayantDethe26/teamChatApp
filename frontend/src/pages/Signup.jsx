import { useState } from "react";
import axios from "axios";

function Signup({ onSignup }) {
  const [username, setUsername] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const handleSignup = () => {
    axios
      .post("http://localhost:4000/auth/register", {
        username,
        email,
        password,
      })
      .then(() => {
        alert("Signup successful! Please login.");
        onSignup();
      })
      .catch(() => alert("Signup failed"));
  };

  return (
    <div style={{ padding: 20 }}>
      <h2>Signup</h2>

      <input
        placeholder="Username"
        value={username}
        onChange={(e) => setUsername(e.target.value)}
      /><br/><br/>

      <input
        placeholder="Email"
        value={email}
        onChange={(e) => setEmail(e.target.value)}
      /><br/><br/>

      <input
        placeholder="Password"
        type="password"
        value={password}
        onChange={(e) => setPassword(e.target.value)}
      /><br/><br/>

      <button onClick={handleSignup}>Signup</button>
    </div>
  );
}

export default Signup;
