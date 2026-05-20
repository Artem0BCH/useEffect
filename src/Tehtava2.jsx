import { useState, useEffect } from "react";

export default function Tehtava2() {
  const [inputVal, setInputVal] = useState("");
  const [userId, setUserId] = useState(null);
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  useEffect(() => {
    if (!userId || userId < 1 || userId > 10) {
      setUser(null);
      return;
    }
    async function fetchUser() {
      setLoading(true);
      setError(null);
      try {
        const res = await fetch(`https://jsonplaceholder.typicode.com/users/${userId}`);
        if (!res.ok) throw new Error(`HTTP-virhe: ${res.status}`);
        const data = await res.json();
        setUser(data);
      } catch (err) {
        setError(err.message);
      } finally {
        setLoading(false);
      }
    }
    fetchUser();
  }, [userId]);

  function handleChange(e) {
    const val = e.target.value;
    setInputVal(val);
    const num = Number(val);
    if (val !== "" && num >= 1 && num <= 10) {
      setUserId(num);
    } else {
      setUserId(null);
    }
  }

  return (
    <div>
      <h2>Käyttäjähaku</h2>
      <label>
        Käyttäjän id (1–10):{" "}
        <input type="number" min="1" max="10" value={inputVal} onChange={handleChange} />
      </label>

      {loading && <p>Ladataan...</p>}
      {error && <p>Virhe: {error}</p>}
      {!loading && !error && user && (
        <div>
          <p>Nimi: {user.name}</p>
          <p>Kaupunki: {user.address.city}</p>
        </div>
      )}
      {!loading && !error && !user && inputVal !== "" && (
        <p>Luku on oltava välillä 1–10.</p>
      )}
    </div>
  );
}
