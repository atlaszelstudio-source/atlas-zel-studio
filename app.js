/* Atlas Zel Studio — central data, four designs, calm motion. */
const DESIGNS = [
  { id: "gumroad-default", name: "Gumroad Default", note: "White, black rules and Gumroad pink — the storefront look, plain and direct.", swatches: ["#ffffff", "#000000", "#ff90e8"] },
  { id: "original", name: "Original Design", note: "The first Atlas look: deep navy, gold, centred and ceremonial.", swatches: ["#050c1c", "#d9b36a", "#2dd4bf"] },
  { id: "studio-atlas", name: "Studio Atlas", note: "The studio default: warm paper, editorial type, navy and gold used sparingly.", swatches: ["#f6f1e7", "#101826", "#b08a3e"] },
  { id: "original-atlas", name: "Original + Atlas Features", note: "Dark editorial pages with the full Atlas feature set and hairline detail.", swatches: ["#0a101d", "#ece5d3", "#c9a45c"] }
];
/* Retained colourings from the previous customizer (accent tints). */
const THEMES = {
  "Studio Gold": "#b08a3e", "Obsidian Gold": "#d9b36a", "Noir Gold": "#8a6d3b", "Sapphire": "#2f6fb2",
  "Emerald": "#147d74", "Violet": "#7c5cff", "Crimson": "#a63a4a", "Ocean Teal": "#12808f",
  "Sunset Amber": "#c47b1e", "Rose Ivory": "#b96a7c", "Royal Indigo": "#4a55a5", "Magenta Pop": "#b23a9e",
  "Carbon Mono": "#5a5a5a", "Burgundy Wine": "#7e2f3e", "Arctic Ice": "#2b7fb8", "Peach Cream": "#c96a3a",
  "Desert Sand": "#a97a3f", "Forest Moss": "#4c7a3f", "Berry Sorbet": "#a63a6e", "Graphite Copper": "#a86a4a",
  "Navy Champagne": "#c9a45c", "Mint Cream": "#2e8f6e", "Plum Noir": "#7a4a8f", "Aurora Night": "#3aa79b"
};
const FONTS = {
  "Editorial Serif": '"Iowan Old Style","Palatino Linotype",Palatino,Georgia,serif',
  "Classic Serif": 'Georgia,"Times New Roman",serif',
  "Modern Sans": '-apple-system,BlinkMacSystemFont,"Segoe UI",Inter,Helvetica,Arial,sans-serif',
  "Book Serif": '"Book Antiqua",Palatino,Georgia,serif',
  "Typewriter": '"Courier New",ui-monospace,monospace'
};
const LAYOUTS = ["Editorial", "Compact", "Spacious", "Wide"];
const MOTIONS = ["Calm", "Off"];

const $ = id => document.getElementById(id);
const state = { design: "studio-atlas", theme: "Studio Gold", font: "Editorial Serif", layout: "Editorial", motion: "Calm" };

function apply(save = true) {
  document.body.dataset.design = state.design;
  document.body.dataset.layout = state.layout.toLowerCase();
  document.body.dataset.motion = state.motion.toLowerCase();
  document.documentElement.style.setProperty("--accent", THEMES[state.theme] || THEMES["Studio Gold"]);
  document.documentElement.style.setProperty("--gold", THEMES[state.theme] || THEMES["Studio Gold"]);
  document.documentElement.style.setProperty("--serif", FONTS[state.font] || FONTS["Editorial Serif"]);
  document.querySelectorAll(".design-card").forEach(c =>
    c.setAttribute("aria-pressed", String(c.dataset.design === state.design)));
  document.querySelectorAll(".design-card .current").forEach(el =>
    el.textContent = el.closest(".design-card").dataset.design === state.design ? "Current design" : "");
  [["themeChips", state.theme], ["fontChips", state.font], ["layoutChips", state.layout], ["motionChips", state.motion]]
    .forEach(([id, val]) => document.querySelectorAll("#" + id + " .chip").forEach(ch =>
      ch.setAttribute("aria-pressed", String(ch.textContent === val))));
  const name = (DESIGNS.find(d => d.id === state.design) || {}).name || state.design;
  $("panelStatus").textContent = name + " · " + state.theme;
  if (save) {
    try { localStorage.setItem("atlas-design", JSON.stringify(state)); } catch (e) {}
    const u = new URL(location);
    u.searchParams.set("design", state.design);
    history.replaceState(null, "", u);
  }
}

function designCard(d) {
  const b = document.createElement("button");
  b.className = "design-card"; b.dataset.design = d.id; b.setAttribute("aria-pressed", "false");
  b.innerHTML = '<span class="swatch-row">' + d.swatches.map(c => '<i style="background:' + c + '"></i>').join("") +
    "</span><strong>" + d.name + "</strong><small>" + d.note + '</small><span class="current"></span>';
  b.addEventListener("click", () => { state.design = d.id; apply(); closePanel(); toast(d.name + " design applied"); });
  return b;
}
DESIGNS.forEach(d => { $("inflowDesigns").append(designCard(d)); $("panelDesigns").append(designCard(d)); });

function chips(id, values, key) {
  values.forEach(v => {
    const b = document.createElement("button");
    b.className = "chip"; b.textContent = v; b.setAttribute("aria-pressed", "false");
    b.addEventListener("click", () => { state[key] = v; apply(); });
    $(id).append(b);
  });
}
chips("themeChips", Object.keys(THEMES), "theme");
chips("fontChips", Object.keys(FONTS), "font");
chips("layoutChips", LAYOUTS, "layout");
chips("motionChips", MOTIONS, "motion");

/* Panel: closes on selection (design cards above), scroll, outside click, Esc. */
const panel = $("designPanel"), toggle = $("designToggle");
function openPanel() { panel.hidden = false; toggle.setAttribute("aria-expanded", "true"); }
function closePanel() { panel.hidden = true; toggle.setAttribute("aria-expanded", "false"); }
toggle.addEventListener("click", () => panel.hidden ? openPanel() : closePanel());
$("panelClose").addEventListener("click", closePanel);
document.addEventListener("keydown", e => { if (e.key === "Escape" && !panel.hidden) closePanel(); });
document.addEventListener("click", e => {
  if (!panel.hidden && !panel.contains(e.target) && e.target !== toggle) closePanel();
});
let scrollYAtOpen = 0;
toggle.addEventListener("click", () => { scrollYAtOpen = window.scrollY; });
window.addEventListener("scroll", () => {
  if (!panel.hidden && Math.abs(window.scrollY - scrollYAtOpen) > 120) closePanel();
}, { passive: true });

$("resetDesign").addEventListener("click", () => {
  Object.assign(state, { design: "studio-atlas", theme: "Studio Gold", font: "Editorial Serif", layout: "Editorial", motion: "Calm" });
  apply(); closePanel(); toast("Reset to Studio Atlas");
});
$("surpriseDesign").addEventListener("click", () => {
  const t = Object.keys(THEMES);
  state.theme = t[Math.floor(Math.random() * t.length)];
  state.design = DESIGNS[Math.floor(Math.random() * DESIGNS.length)].id;
  apply(); toast("A different look — " + state.theme);
});

/* Restore saved / URL design (previous links keep working). */
try {
  const q = new URLSearchParams(location.search).get("design");
  const saved = JSON.parse(localStorage.getItem("atlas-design") || "null");
  if (saved) Object.assign(state, saved);
  if (q && DESIGNS.some(d => d.id === q)) state.design = q;
} catch (e) {}
apply(false);

/* Central data: brand-links.json + live-data.json, honest status. */
const FALLBACK_LINKS = [
  ["Instagram", "@atlas.zel.studio", "https://www.instagram.com/atlas.zel.studio/", "Product previews, design details and quiet behind-the-scenes notes from the studio.", "Follow on Instagram"],
  ["Threads", "@atlas.zel.studio", "https://www.threads.net/@atlas.zel.studio", "Short studio notes, launch updates and creative conversation.", "Join the conversation"],
  ["Facebook", "Atlas Zel Studio", "https://www.facebook.com/atlas.zel.studio/", "The official Page for announcements and new collections.", "Visit the Page"],
  ["Pinterest", "atlaszelstudio", "https://www.pinterest.com/atlaszelstudio/", "Boards for planners, templates, coloring pages and calm design inspiration.", "Browse the boards"],
  ["X", "@Atlaszel_studio", "https://x.com/Atlaszel_studio", "Build-in-public notes and short updates as collections take shape.", "Follow on X"],
  ["YouTube", "@atlaszelstudio", "https://www.youtube.com/@atlaszelstudio", "Product walkthroughs and studio videos, published as collections launch.", "Watch on YouTube"],
  ["Bluesky", "atlaszelstudio.bsky.social", "https://bsky.app/profile/atlaszelstudio.bsky.social", "A calmer corner for studio updates and design finds.", "Follow on Bluesky"],
  ["Substack", "atlaszelstudio.substack.com", "https://atlaszelstudio.substack.com/", "Letters from the studio — new releases, free samples and honest progress.", "Read the letters"],
  ["Reddit", "u/atlaszelstudio", "https://www.reddit.com/user/atlaszelstudio/", "Community posts and discussion around digital products and design.", "Visit the profile"],
  ["Medium", "@atlaszelstudio", "https://medium.com/@atlaszelstudio", "Longer essays on building premium digital products.", "Read on Medium"],
  ["Twitch", "atlaszelstudio", "https://www.twitch.tv/atlaszelstudio", "Occasional live design sessions and studio streams.", "Visit the channel"],
  ["Mastodon", "@atlaszelstudio@mastodon.social", "https://mastodon.social/@atlaszelstudio", "Federated updates for the open-web audience.", "Follow on Mastodon"],
  ["Tumblr", "atlaszelstudio", "https://www.tumblr.com/atlaszelstudio", "Visual notes, covers and collection moodboards.", "Visit the blog"],
  ["Quora", "Atlas Zel Studio", "https://www.quora.com/profile/Atlas-Zel-Studio", "Answers on design, business and digital products.", "Read the answers"],
  ["Snapchat", "atlaszelstudio", "https://www.snapchat.com/@atlaszelstudio", "Quick studio moments and first looks.", "Add on Snapchat"],
  ["GitHub", "atlaszelstudio-source", "https://github.com/atlaszelstudio-source", "The public home of this website and open studio projects.", "View on GitHub"],
  ["Email", "atlaszelstudio@gmail.com", "mailto:atlaszelstudio@gmail.com", "Questions, support and business enquiries — write to the studio directly.", "Write to us"]
].map(([name, handle, url, bio, cta]) => ({ name, handle, url, bio, cta }));

function renderLinks(links) {
  $("linkList").innerHTML = links.map((l, i) =>
    '<li><a class="link-row" href="' + l.url + '"' + (l.url.startsWith("http") ? ' target="_blank" rel="noopener"' : "") + ">" +
    '<span class="row-num">' + String(i + 1).padStart(2, "0") + "</span>" +
    '<span class="row-main"><strong>' + l.name + "</strong><small>" + l.bio + "</small></span>" +
    '<span class="row-side">' + l.handle + '<span class="cta">' + l.cta + " →</span></span></a></li>").join("");
}
function renderCollection(items) {
  $("collectionList").innerHTML = items.map((c, i) =>
    '<li><div class="collection-row"><span class="row-num">' + String(i + 1).padStart(2, "0") + "</span>" +
    '<span class="row-main"><strong>' + c.name + "</strong></span>" +
    '<span class="row-side"><span class="state-tag">' + c.state + "</span></span></div></li>").join("");
}
function setStatus(kind, text, updated) {
  $("liveDot").className = "live-dot" + (kind === "live" ? "" : " " + kind);
  $("liveStatus").textContent = text;
  if (updated) {
    const d = new Date(updated);
    $("lastUpdated").textContent = "Last updated " + d.toLocaleString("en-GB",
      { timeZone: "Africa/Casablanca", day: "numeric", month: "short", year: "numeric", hour: "2-digit", minute: "2-digit" }) + " (Africa/Casablanca)";
  }
}
async function loadData() {
  renderLinks(FALLBACK_LINKS);
  try {
    const [linksRes, liveRes] = await Promise.all([fetch("brand-links.json"), fetch("live-data.json")]);
    if (!linksRes.ok || !liveRes.ok) throw new Error("data fetch failed");
    const links = await linksRes.json(), live = await liveRes.json();
    if (Array.isArray(links.links) && links.links.length) renderLinks(links.links);
    if (Array.isArray(live.collections)) renderCollection(live.collections);
    const ageDays = (Date.now() - new Date(live.lastUpdated).getTime()) / 86400000;
    if (!navigator.onLine) setStatus("offline", "Offline — showing last saved studio data", live.lastUpdated);
    else if (ageDays > 14) setStatus("stale", "Studio data may be stale", live.lastUpdated);
    else setStatus("live", "Live studio data", live.lastUpdated);
    if (live.productsPublished === 0) {
      $("shopStatus").textContent = "Honest status: 0 products published yet. " + (live.statusNote || "") +
        " No invented prices, sales or reviews.";
    }
  } catch (e) {
    renderCollection([
      "2027 Creator Life Planner", "Irregular-Income Budget Spreadsheet", "Notion Creator Content OS",
      "Canva Social Template Kit", "Bold & Easy Cozy Coloring Book"
    ].map(name => ({ name, state: "In preparation" })));
    setStatus(navigator.onLine ? "stale" : "offline",
      navigator.onLine ? "Showing saved studio data" : "Offline — showing saved studio data", null);
  }
}
loadData();
window.addEventListener("offline", () => setStatus("offline", "Offline — showing last saved studio data", null));
window.addEventListener("online", loadData);

function toast(m) {
  const t = $("toast"); t.textContent = m; t.classList.add("show");
  setTimeout(() => t.classList.remove("show"), 2400);
}
document.querySelectorAll("[data-copy]").forEach(b => b.addEventListener("click", async () => {
  try { await navigator.clipboard.writeText(b.dataset.copy); toast("Link copied"); }
  catch (e) { toast(b.dataset.copy); }
}));
