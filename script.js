/* ============================================================
   FJ DisplayPro Tech — Mostruário (versão estática, sem admin)
   Os itens vêm de items.js — edite aquele arquivo para
   adicionar, mudar ou remover casos do mostruário.
   ============================================================ */

let currentFilter = "todos";

const grid = document.getElementById("showcaseGrid");
const filterRow = document.getElementById("filterRow");
const viewOverlay = document.getElementById("viewOverlay");
const viewContent = document.getElementById("viewContent");

document.getElementById("year").textContent = new Date().getFullYear();

// ------------------------------------------------------------
// OVERLAY (modal de "ver detalhes")
// ------------------------------------------------------------
function openOverlay(el) { el.classList.add("show"); }
function closeOverlay(el) { el.classList.remove("show"); }

document.querySelectorAll("[data-close]").forEach(btn => {
  btn.addEventListener("click", () => {
    document.querySelectorAll(".overlay").forEach(o => closeOverlay(o));
  });
});
document.querySelectorAll(".overlay").forEach(o => {
  o.addEventListener("click", (e) => { if (e.target === o) closeOverlay(o); });
});
document.addEventListener("keydown", (e) => {
  if (e.key === "Escape") document.querySelectorAll(".overlay").forEach(o => closeOverlay(o));
});

// ------------------------------------------------------------
// FILTERS
// ------------------------------------------------------------
filterRow.addEventListener("click", (e) => {
  const btn = e.target.closest(".chip");
  if (!btn) return;
  filterRow.querySelectorAll(".chip").forEach(c => c.classList.remove("active"));
  btn.classList.add("active");
  currentFilter = btn.dataset.filter;
  renderGrid();
});

// ------------------------------------------------------------
// RENDER GRID
// ------------------------------------------------------------
function renderGrid() {
  grid.innerHTML = "";

  const filtered = currentFilter === "todos"
    ? SHOWCASE_ITEMS
    : SHOWCASE_ITEMS.filter(i => i.category === currentFilter);

  if (filtered.length === 0) {
    grid.innerHTML = `<div class="empty-state">
      <h3>Nenhum item nessa categoria ainda</h3>
      <p>Em breve novos casos recuperados serão publicados aqui.</p>
    </div>`;
    return;
  }

  filtered.forEach(item => {
    const card = document.createElement("div");
    card.className = "card";
    card.innerHTML = `
      <div class="card-media">
        <span class="card-tag">${escapeHtml(item.category)}</span>
        <div class="split">
          <img class="b" src="${item.before}" alt="Antes — ${escapeHtml(item.title)}">
          <img src="${item.after}" alt="Depois — ${escapeHtml(item.title)}">
        </div>
        <div class="seamline"></div>
      </div>
      <div class="card-body">
        <h3>${escapeHtml(item.title)}</h3>
        <div class="card-model">${escapeHtml(item.model || "—")}</div>
        <p>${escapeHtml(item.description || "")}</p>
        <div class="card-foot">
          <span class="card-date">${formatDate(item.date)}</span>
        </div>
      </div>
    `;
    card.addEventListener("click", () => openViewModal(item));
    grid.appendChild(card);
  });
}

function escapeHtml(str) {
  const div = document.createElement("div");
  div.textContent = str ?? "";
  return div.innerHTML;
}

function formatDate(iso) {
  if (!iso) return "";
  const d = new Date(iso + "T00:00:00");
  if (isNaN(d)) return iso;
  return d.toLocaleDateString("pt-BR", { day: "2-digit", month: "short", year: "numeric" });
}

// ------------------------------------------------------------
// VIEW MODAL (ampliar caso)
// ------------------------------------------------------------
function openViewModal(item) {
  viewContent.innerHTML = `
    <h3 style="margin-bottom:4px">${escapeHtml(item.title)}</h3>
    <p class="sub" style="margin-bottom:18px">${escapeHtml(item.category)} · ${escapeHtml(item.model || "—")} · ${formatDate(item.date)}</p>
    <div class="upload-row" style="margin-bottom:16px">
      <div>
        <div class="card-tag" style="position:static;display:inline-block;margin-bottom:8px">Antes</div>
        <img src="${item.before}" style="border-radius:10px;border:1px solid var(--line)" alt="Antes">
      </div>
      <div>
        <div class="card-tag" style="position:static;display:inline-block;margin-bottom:8px;color:var(--blue-soft)">Depois</div>
        <img src="${item.after}" style="border-radius:10px;border:1px solid var(--line)" alt="Depois">
      </div>
    </div>
    <p style="color:var(--muted);font-size:14px">${escapeHtml(item.description || "Sem descrição adicional.")}</p>
  `;
  openOverlay(viewOverlay);
}

// ------------------------------------------------------------
// HERO BEFORE/AFTER SLIDER
// ------------------------------------------------------------
const heroCompare = document.getElementById("heroCompare");
const compareRange = document.getElementById("compareRange");
compareRange.addEventListener("input", () => {
  heroCompare.style.setProperty("--pos", compareRange.value + "%");
});

// ------------------------------------------------------------
// INIT
// ------------------------------------------------------------
renderGrid();
