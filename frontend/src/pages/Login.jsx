import { useState } from "react";
import { useNavigate } from "react-router";
import { BASE_URL } from "../App";

export default function Login({ setUser }) {
  const [form, setForm] = useState({ email: "", password: "" });

  // const navigate = useNavigate()

  function handleChange(e) {
    setForm({ ...form, [e.target.id]: e.target.value });
  }

  async function handleSubmit(e) {
    e.preventDefault();
    try {
      // send off our form data to our register route (in our backend)
      const response = await fetch(`${BASE_URL}/api/users/login`, {
        method: "POST",
        body: JSON.stringify(form),
        headers: {
          "Content-Type": "application/json",
        },
      });
      // const data = await response.json()

      const data = await response.json();
      console.log(response.status, data);

      if (!response.ok) {
        console.log(data.message); // show the server's error
        return;
      }
      localStorage.setItem("token", data.token);

      setUser(data.user);
    } catch (e) {
      console.log(e);
    }
  }

  return (
    <div>
      <h1>Login</h1>

      <form onSubmit={handleSubmit}>
        <label htmlFor="email">Email:</label>
        <input
          type="email"
          id="email"
          value={form.email}
          onChange={handleChange}
          required
        />
        <br />
        <br />

        <label htmlFor="password">Password:</label>
        <input
          type="password"
          id="password"
          value={form.password}
          onChange={handleChange}
          required
        />
        <br />
        <br />

        <button>Login</button>
      </form>
    </div>
  );
}
