import { useState } from 'react';
import { BASE_URL } from '../App';

export default function Register() {

    const [form, setForm] = useState({ username: '', password: '', email: '' });

    function handleChange(e) {
        setForm({ ...form, [e.target.id]: e.target.value });
    }

    async function handleSubmit(e) {
        e.preventDefault();
        try {
            // send off our form data to our register route (in our backend)
            const response = await fetch(`${BASE_URL}/api/users/register`, {
                method: 'POST',
                body: JSON.stringify(form),
                headers: {
                    'Content-Type': 'application/json'
                }
            })
            const data = await response.json()
            console.log(data);
        } catch (e) {
            console.log(e)
        }
    }

    return (
        <div>
            <h1>Register</h1>

            <form onSubmit={handleSubmit}>

                <label htmlFor="username">Username:</label>
                <input
                    type="text"
                    id="username"
                    value={form.username}
                    onChange={handleChange}
                    required
                />
                <br /><br />

                <label htmlFor="email">Email:</label>
                <input
                    type="email"
                    id="email"
                    value={form.email}
                    onChange={handleChange}
                    required
                />
                <br /><br />

                <label htmlFor="password">Password:</label>
                <input
                    type="password"
                    id="password"
                    value={form.password}
                    onChange={handleChange}
                    required
                />
                <br /><br />

                <button>Register</button>
            </form>
        </div>
    )
}