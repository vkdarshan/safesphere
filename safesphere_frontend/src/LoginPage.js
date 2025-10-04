import React, { useState } from 'react';
import axios from 'axios';
import { useNavigate } from 'react-router-dom';

const API_URL = 'http://localhost:8000/api/auth';

function LoginPage() {
    const [username, setUsername] = useState('');
    const [password, setPassword] = useState('');
    const navigate = useNavigate();

    const handleSubmit = (e) => {
        e.preventDefault();
        axios.post(`${API_URL}/login/`, { username, password })
            .then(res => {
                // Save the token
                localStorage.setItem('accessToken', res.data.access_token);
                alert('Login successful!');
                navigate('/'); // Go to the homepage
            })
            .catch(err => alert('Invalid credentials. Please try again.'));
    };

    return (
        <div className="auth-form post-card">
            <h2>Login</h2>
            <form onSubmit={handleSubmit}>
                <input type="text" value={username} onChange={e => setUsername(e.target.value)} placeholder="Username" required />
                <input type="password" value={password} onChange={e => setPassword(e.target.value)} placeholder="Password" required />
                <button type="submit">Login</button>
            </form>
        </div>
    );
}
export default LoginPage;