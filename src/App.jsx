import { useState } from "react";
import { supabase } from "./supabase";

export default function App() {
  const [name, setName] = useState("");
  const [room, setRoom] = useState("");
  const [message, setMessage] = useState("");

  async function login() {
    const { data, error } = await supabase.auth.signInAnonymously();
    if (error) throw error;
    return data.user;
  }

  async function createRoom() {
    try {
      if (!name.trim()) {
        setMessage("Skriv ditt namn först!");
        return;
      }

      setMessage("Skapar spelrum...");
      const user = await login();
      const code = Math.random().toString(36).substring(2, 8).toUpperCase();

      const { data: game, error } = await supabase
        .from("game_rooms")
        .insert({
          room_code: code,
          host_id: user.id,
          settings: {
            players: 8,
            cash: 10000,
            rent: true,
            transfers: true,
            trades: true,
            doubles: true,
            triple: true,
            freeParking: false
          }
        })
        .select()
        .single();

      if (error) throw error;

      const { error: playerError } = await supabase
        .from("game_players")
        .insert({
          room_id: game.id,
          user_id: user.id,
          display_name: name,
          balance: 10000,
          position: 0,
          turn_order: 1
        });

      if (playerError) throw playerError;

      setRoom(code);
      setMessage("Spelrummet är skapat! Rumskod: " + code);
    } catch (error) {
      setMessage("Fel: " + error.message);
    }
  }

  async function joinRoom() {
    try {
      if (!name.trim() || !room.trim()) {
        setMessage("Fyll i namn och rumskod!");
        return;
      }

      setMessage("Ansluter...");
      const user = await login();

      const { data: game, error } = await supabase
        .from("game_rooms")
        .select("*")
        .eq("room_code", room.toUpperCase())
        .eq("status", "waiting")
        .single();

      if (error) throw error;

      const { data: players, error: playerError } = await supabase
        .from("game_players")
        .select("*")
        .eq("room_id", game.id);

      if (playerError) throw playerError;
      if (players.length >= 8) throw new Error("Rummet är fullt!");

      const { error: joinError } = await supabase
        .from("game_players")
        .insert({
          room_id: game.id,
          user_id: user.id,
          display_name: name,
          balance: 10000,
          position: 0,
          turn_order: players.length + 1
        });

      if (joinError) throw joinError;

      setMessage("Du har gått med i rum " + room.toUpperCase() + "!");
    } catch (error) {
      setMessage("Fel: " + error.message);
    }
  }

  return (
    <main className="page">
      <section className="panel">
        <div className="dice">🎲</div>
        <p className="tag">SPELA MED KOMPISAR</p>
        <h1>KOMPIS-<span>MONOPOL</span></h1>
        <p className="intro">
          Köp gator, bygg ditt imperium och utmana dina vänner!
        </p>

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
