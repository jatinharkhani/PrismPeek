// pages/index.js
import { useState } from 'react';

export default function Home({ serverTime }) {
  const [message, setMessage] = useState('');

  const fetchMessage = async () => {
    const res = await fetch('/api/hello');
    const data = await res.json();
    setMessage(data.message);
  };

  return (
    <div style={{ padding: 20, fontFamily: 'Arial, sans-serif' }}>
      <h1>Next.js Fullstack Demo</h1>
      <p>Server time (from getServerSideProps): <strong>{serverTime}</strong></p>

      <button onClick={fetchMessage} style={{ marginTop: 20, padding: '10px 20px' }}>
        Call API Route
      </button>

      {message && <p style={{ marginTop: 10 }}>API Response: <em>{message}</em></p>}
    </div>
  );
}

// Next.js server-side rendering (Node.js logic runs here)
export async function getServerSideProps() {
  const serverTime = new Date().toLocaleString();

  // You could fetch data here, connect to DB, etc.

  return {
    props: { serverTime },
  };
}

//End
