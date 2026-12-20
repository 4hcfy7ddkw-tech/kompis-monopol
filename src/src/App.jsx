
import { useState } from "react";
import { supabase } from "./supabase";

export default function App() {
  const [name, setName] = useState("");
  const [room, setRoom] = useState("");
  const [message, setMessage] = useState("");

  async function createRoom() {
    if (!name.trim()) return setMessage("Skriv ditt namn först!");
    setMessage("Vi förbereder ditt spelrum...");
  }

  async function joinRoom() {
    if (!name.trim() || !room.trim()) {
      return setMessage("Fyll i namn och rumskod!");
    }
    setMessage("Vi ansluter till spelrummet...");
  }

  return (
    <main className="page">
      <section className="panel">
        <div className="dice">🎲</div>
        <p className="tag">SPELA MED KOMPISAR</p>
        <h1>KOMPIS-<span>MONOPOL</span></h1>
        <p className="intro">Köp gator, bygg ditt imperium och utmana dina vänner!</p>

        <label>Ditt spelarnamn</label>
        <input
          value={name}
          onChange={e => setName(e.target.value)}
          placeholder="Skriv ditt namn"
          maxLength={20}
        />

        <button className="primary" onClick={createRoom}>
          ✨ Skapa nytt spel
        </button>

        <div className="separator">ELLER GÅ MED I ETT SPEL</div>

        <input
          value={room}
          onChange={e => setRoom(e.target.value.toUpperCase())}
          placeholder="Skriv rumskod"
          maxLength={8}
        />
        <button className="secondary" onClick={joinRoom}>
          Gå med i spel →
        </button>

        {message && <p className="message">{message}</p>}
        <footer>2–8 SPELARE · 10 000 KR STARTKAPITAL</footer>
      </section>
    </main>
  );
}
