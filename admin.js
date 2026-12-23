
import { createClient } from "https://cdn.jsdelivr.net/npm/@supabase/supabase-js@2/+esm";
import { SUPABASE_URL, SUPABASE_ANON_KEY } from "./config.js";

const status = document.getElementById("status");
const items = document.getElementById("items");

const db = SUPABASE_URL.startsWith("PASTE_")
  ? null
  : createClient(SUPABASE_URL, SUPABASE_ANON_KEY);

if (!db) {
  status.textContent = "पहले config.js में Supabase URL और anon key डालें।";
}

document.getElementById("login").onclick = async () => {
  if (!db) return;
  const email = document.getElementById("email").value;
  const password = document.getElementById("password").value;

  const { error } = await db.auth.signInWithPassword({ email, password });
  status.textContent = error ? error.message : "Login सफल हुआ।";
  if (!error) list();
};

document.getElementById("logout").onclick = async () => {
  if (!db) return;
  await db.auth.signOut();
  status.textContent = "Logout हो गया।";
  items.innerHTML = "";
};

document.getElementById("add").onclick = async () => {
  if (!db) return;

  const { data: { user } } = await db.auth.getUser();
  if (!user) {
    status.textContent = "पहले Admin Login करें।";
    return;
  }

  const file = document.getElementById("media").files[0];
  if (!file) {
    status.textContent = "फोटो या वीडियो चुनें।";
    return;
  }

  const name = document.getElementById("name").value.trim();
  if (!name) {
    status.textContent = "डिज़ाइन का नाम लिखें।";
    return;
  }

  const path = Date.now() + "-" + file.name.replace(/[^a-zA-Z0-9._-]/g, "_");
  const upload = await db.storage.from("catalog-media").upload(path, file);

  if (upload.error) {
    status.textContent = upload.error.message;
    return;
  }

  const url = db.storage.from("catalog-media").getPublicUrl(path).data.publicUrl;

  const { error } = await db.from("products").insert({
    name,
    category: document.getElementById("category").value,
    description: document.getElementById("description").value,
    media_url: url,
    storage_path: path,
    published: true
  });

  status.textContent = error ? error.message : "डिज़ाइन अपलोड हो गया।";
  if (!error) list();
};

async function list() {
  if (!db) return;

  const { data, error } = await db.from("products")
    .select("*").order("created_at", { ascending: false });

  if (error) {
    items.textContent = error.message;
    return;
  }

  items.innerHTML = (data || []).map(item => `
    <p>${item.name} — ${item.category}
    <button data-id="${item.id}">Delete</button></p>
  `).join("");

  items.querySelectorAll("button").forEach(button => {
    button.onclick = async () => {
      await db.from("products").delete().eq("id", button.dataset.id);
      list();
    };
  });
}
