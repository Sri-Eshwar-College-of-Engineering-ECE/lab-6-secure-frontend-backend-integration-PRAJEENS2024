import { useEffect, useMemo, useState } from 'react';
import Login from './components/Login';
import ProtectedData from './components/ProtectedData';
import { getTokenFromStorage, setTokenToStorage } from './services/authService';

function App() {
  const [token, setToken] = useState(getTokenFromStorage());

  useEffect(() => {
    if (token) setTokenToStorage(token);
  }, [token]);

  const isLoggedIn = useMemo(() => !!token, [token]);

  return (
    <div style={{ fontFamily: 'Arial, sans-serif', margin: 24 }}>
      <h1>React + Spring Boot JWT Auth</h1>
      {isLoggedIn ? (
        <div>
          <button onClick={() => { setToken(null); localStorage.removeItem('jwtToken'); }}>Logout</button>
          <ProtectedData token={token} />
        </div>
      ) : (
        <Login onLogin={setToken} />
      )}
    </div>
  );
}

export default App;
