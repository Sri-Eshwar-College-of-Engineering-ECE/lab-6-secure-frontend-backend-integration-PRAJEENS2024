import { useEffect, useState } from 'react';
import { fetchProtected } from '../services/apiService';

export default function ProtectedData({ token }) {
  const [userMessage, setUserMessage] = useState('');
  const [adminMessage, setAdminMessage] = useState('');

  useEffect(() => {
    async function load() {
      const [userResp, adminResp] = await Promise.all([
        fetchProtected('/api/user', token),
        fetchProtected('/api/admin', token)
      ]);
      setUserMessage(userResp);
      setAdminMessage(adminResp);
    }
    load().catch(console.error);
  }, [token]);

  return (
    <div style={{ marginTop: 20 }}>
      <h2>Protected endpoints</h2>
      <div>
        <strong>/api/user:</strong> <span>{userMessage}</span>
      </div>
      <div>
        <strong>/api/admin:</strong> <span>{adminMessage}</span>
      </div>
    </div>
  );
}
