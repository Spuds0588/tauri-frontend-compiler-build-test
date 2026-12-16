import { useState, type FormEvent } from "react";
import { invoke } from "@tauri-apps/api/core";

export default function App() {
  const [name, setName] = useState("World");
  const [message, setMessage] = useState("");

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setMessage("Calling greet...");
    try {
      setMessage(await invoke<string>("greet", { name }));
    } catch (error) {
      setMessage(error instanceof Error ? error.message : String(error));
    }
  }

  return (
    <main className="shell">
      <p className="eyebrow">Tauri + React</p>
      <h1>Build CI React</h1>
      <p className="lede">
        Call the Rust <code>greet</code> command from this frontend.
      </p>
      <form className="card" onSubmit={handleSubmit}>
        <label htmlFor="name">Your name</label>
        <div className="row">
          <input
            id="name"
            name="name"
            value={name}
            onChange={(event) => setName(event.currentTarget.value)}
            autoComplete="off"
          />
          <button type="submit">Greet</button>
        </div>
        <output className="output" aria-live="polite">
          {message}
        </output>
      </form>
    </main>
  );
}
