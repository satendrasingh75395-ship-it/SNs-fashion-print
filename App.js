
import { createClient } from "https://cdn.jsdelivr.net/npm/@supabase/supabase-js@2/+esm";
import { SUPABASE_URL, SUPABASE_ANON_KEY } from "./config.js";

const root = document.querySelector("#catalog");

document.querySelectorAll("[data-cat]").forEach(button => {
  button.addEventListener("click", () => load(button.dataset.cat));
});

async function load(cat = "All") {
  if (SUPABASE_URL.startsWith("PASTE_")) {
    root.innerHTML = "<p>कैटलॉग जल्द अपडेट होगा।</p>";
    return;
  }

  const db = createClient(SUPABASE_URL, SUPABASE_ANON_KEY);

  let q = db.from("products")
    .select("*")
    .eq("published", true)
    .order("created_at", { ascending: false });

  if (cat !== "All") q = q.eq("category", cat);

  const { data, error } = await q;

  if (error) {
    root.textContent = "कैटलॉग लोड नहीं हो पाया।";
    return;
  }

  root.innerHTML = data.length
    ? data.map(x => `
      <article class="card">
        ${/\.(mp4|webm)$/i.test(x.media_url || "")
          ? `<video controls src="${x.media_url}"></video>`
          : `<img src="${x.media_url || ""}" alt="">`}
        <h3>${esc(x.name)}</h3>
        <p>${esc(x.description || "")}</p>
        <a href="https://wa.me/917065702189?text=${encodeURIComponent("Namaste, mujhe " + x.name + " design ki jaankari chahiye.")}">इस डिज़ाइन के लिए पूछें</a>
      </article>
    `).join("")
    : "<p>अभी कोई डिज़ाइन उपलब्ध नहीं है।</p>";
}

function esc(s) {
  return String(s).replace(/[&<>"']/g, c => ({
    "&": "&amp;", "<": "&lt;", ">": "&gt;",
    '"': "&quot;", "'": "&#39;"
  }[c]));
}

load();
