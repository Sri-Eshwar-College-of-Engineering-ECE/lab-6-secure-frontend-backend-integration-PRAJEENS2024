import { useState } from 'react';
import { login } from '../services/apiService';

export default function Login({ onLogin }) {
  const [username, setUsername] = useState('user');
  const [password, setPassword] = useState('userpass');
  const [error, setError] = useState(null);

  async function submit(event) {
    event.preventDefault();
    setError(null);

    try {
      const data = await login(username, password);
      onLogin(data.token);
    } catch (ex) {
      setError(ex.message || 'Login failed');
    }
  }

  return (
    <form onSubmit={submit} style={{ maxWidth: 320 }}>
      <div>
        <label>Username</label><br />
        <input value={username} onChange={e => setUsername(e.target.value)} />
      </div>
      <div>
        <label>Password</label><br />
        <input type="password" value={password} onChange={e => setPassword(e.target.value)} />
      </div>
      <button type="submit">Login</button>
      {error && <p style={{ color: 'red' }}>{error}</p>}
    </form>
  );
}
