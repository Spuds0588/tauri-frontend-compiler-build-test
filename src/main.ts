import { invoke } from "@tauri-apps/api/core";
import "./styles.css";

const app = document.querySelector<HTMLDivElement>("#app");
if (!app) throw new Error("Missing #app element");

app.innerHTML = `
  <main class="shell">
    <p class="eyebrow">Tauri + Vite</p>
    <h1>Lib Publish Test</h1>
    <p class="lede">Call the Rust <code>greet</code> command from this frontend.</p>
    <form id="greet-form" class="card">
      <label for="name">Your name</label>
      <div class="row">
        <input id="name" name="name" value="World" autocomplete="off" />
        <button type="submit">Greet</button>
      </div>
      <output id="output" class="output" aria-live="polite"></output>
    </form>
  </main>
`;

const form = document.querySelector<HTMLFormElement>("#greet-form");
const output = document.querySelector<HTMLOutputElement>("#output");

form?.addEventListener("submit", async (event) => {
  event.preventDefault();
  if (!output) return;
  const name = String(new FormData(form).get("name") ?? "");
  output.textContent = "Calling greet...";
  try {
    output.textContent = await invoke<string>("greet", { name });
  } catch (error) {
    output.textContent = error instanceof Error ? error.message : String(error);
  }
});
