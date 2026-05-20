import { useState, useEffect } from "react";

export default function Tehtava3() {
  const [userId, setUserId] = useState(1);
  const [user, setUser] = useState(null);
  const [posts, setPosts] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  useEffect(() => {
    async function fetchAll() {
      setLoading(true);
      setError(null);
      try {
        const [userRes, postsRes] = await Promise.all([
          fetch(`https://jsonplaceholder.typicode.com/users/${userId}`),
          fetch(`https://jsonplaceholder.typicode.com/posts?userId=${userId}`),
        ]);
        if (!userRes.ok) throw new Error(`Käyttäjävirhe: ${userRes.status}`);
        if (!postsRes.ok) throw new Error(`Postausvirhe: ${postsRes.status}`);
        const [userData, postsData] = await Promise.all([
          userRes.json(),
          postsRes.json(),
        ]);
        setUser(userData);
        setPosts(postsData.slice(0, 10));
      } catch (err) {
        setError(err.message);
      } finally {
        setLoading(false);
      }
    }
    fetchAll();
  }, [userId]);

  return (
    <div>
      <h2>Käyttäjäselain</h2>
      <button onClick={() => setUserId((id) => Math.max(1, id - 1))} disabled={userId <= 1}>
        Edellinen
      </button>
      <span> Käyttäjä {userId} / 10 </span>
      <button onClick={() => setUserId((id) => Math.min(10, id + 1))} disabled={userId >= 10}>
        Seuraava
      </button>

      {loading && <p>Ladataan...</p>}
      {error && <p>Virhe: {error}</p>}

      {!loading && !error && user && (
        <div>
          <p>Nimi: {user.name}</p>
          <p>Kaupunki: {user.address.city}</p>
          <h3>Postaukset</h3>
          <ul>
            {posts.map((post) => (
              <li key={post.id}>{post.title}</li>
            ))}
          </ul>
        </div>
      )}
    </div>
  );
}
