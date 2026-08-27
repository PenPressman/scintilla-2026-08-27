/* Spark Alchemy — browser game logic (drag, combine, persist). */
(function () {
  "use strict";

  const { ELEMENTS, STARTERS, combine } = window.SparkAlchemy;
  const STORAGE_KEY = "spark-alchemy-discovered";
  const TOTAL = Object.keys(ELEMENTS).length;

  const board = document.getElementById("board");
  const palette = document.getElementById("palette");
  const hint = document.getElementById("hint");
  const countEl = document.getElementById("count");
  const toast = document.getElementById("toast");

  // ----- persistence ---------------------------------------------------
  function loadDiscovered() {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (raw) {
        const ids = JSON.parse(raw).filter((id) => ELEMENTS[id]);
        if (ids.length) return new Set(ids);
      }
    } catch (e) {
      /* ignore corrupt storage */
    }
    return new Set(STARTERS);
  }

  function saveDiscovered() {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify([...discovered]));
    } catch (e) {
      /* storage may be unavailable; the game still plays */
    }
  }

  let discovered = loadDiscovered();

  // ----- sidebar palette ----------------------------------------------
  function renderPalette() {
    palette.innerHTML = "";
    const ids = [...discovered].sort((a, b) =>
      ELEMENTS[a].name.localeCompare(ELEMENTS[b].name)
    );
    for (const id of ids) {
      const chip = document.createElement("div");
      chip.className = "chip";
      chip.dataset.id = id;
      chip.innerHTML =
        '<span class="glyph">' +
        ELEMENTS[id].emoji +
        '</span><span>' +
        ELEMENTS[id].name +
        "</span>";
      chip.addEventListener("click", () => spawnToken(id));
      palette.appendChild(chip);
    }
    countEl.textContent = discovered.size + " / " + TOTAL;
  }

  function discover(id) {
    if (!discovered.has(id)) {
      discovered.add(id);
      saveDiscovered();
      renderPalette();
      return true;
    }
    return false;
  }

  // ----- board tokens --------------------------------------------------
  function spawnToken(id, x, y) {
    hint.style.display = "none";
    const rect = board.getBoundingClientRect();
    if (x == null) x = rect.width / 2 + (Math.random() * 80 - 40);
    if (y == null) y = rect.height / 2 + (Math.random() * 80 - 40);

    const el = document.createElement("div");
    el.className = "token pop";
    el.dataset.id = id;
    el.style.left = x + "px";
    el.style.top = y + "px";
    el.innerHTML =
      '<span class="glyph">' +
      ELEMENTS[id].emoji +
      '</span><span class="name">' +
      ELEMENTS[id].name +
      "</span>";
    el.addEventListener("animationend", () => el.classList.remove("pop"), {
      once: true,
    });
    makeDraggable(el);
    board.appendChild(el);
    return el;
  }

  function tokenCenter(el) {
    return { x: parseFloat(el.style.left), y: parseFloat(el.style.top) };
  }

  // Find another token whose center is close to this one.
  function findOverlap(el) {
    const c = tokenCenter(el);
    let best = null;
    let bestDist = 60; // px threshold for a "drop onto"
    for (const other of board.querySelectorAll(".token")) {
      if (other === el) continue;
      const o = tokenCenter(other);
      const d = Math.hypot(c.x - o.x, c.y - o.y);
      if (d < bestDist) {
        best = other;
        bestDist = d;
      }
    }
    return best;
  }

  function makeDraggable(el) {
    let dx = 0;
    let dy = 0;
    let hot = null;

    function onDown(ev) {
      ev.preventDefault();
      const c = tokenCenter(el);
      const p = pointerPos(ev);
      dx = p.x - c.x;
      dy = p.y - c.y;
      el.classList.add("dragging");
      el.setPointerCapture(ev.pointerId);
      el.addEventListener("pointermove", onMove);
      el.addEventListener("pointerup", onUp);
    }

    function onMove(ev) {
      const p = pointerPos(ev);
      const rect = board.getBoundingClientRect();
      const x = Math.max(0, Math.min(rect.width, p.x - dx));
      const y = Math.max(0, Math.min(rect.height, p.y - dy));
      el.style.left = x + "px";
      el.style.top = y + "px";

      const over = findOverlap(el);
      if (over !== hot) {
        if (hot) hot.classList.remove("hot");
        hot = over;
        if (hot) hot.classList.add("hot");
      }
    }

    function onUp() {
      el.classList.remove("dragging");
      el.removeEventListener("pointermove", onMove);
      el.removeEventListener("pointerup", onUp);
      if (hot) hot.classList.remove("hot");

      const target = findOverlap(el);
      if (target) tryCombine(el, target);
      hot = null;
    }

    el.addEventListener("pointerdown", onDown);
  }

  function pointerPos(ev) {
    const rect = board.getBoundingClientRect();
    return { x: ev.clientX - rect.left, y: ev.clientY - rect.top };
  }

  function tryCombine(a, b) {
    const result = combine(a.dataset.id, b.dataset.id);
    if (!result) {
      // No recipe: nudge them apart so they don't sit stacked.
      const c = tokenCenter(a);
      a.style.left = c.x + 70 + "px";
      showToast("Nothing happens… try another pair.");
      return;
    }
    const at = tokenCenter(b);
    a.remove();
    b.remove();
    const fresh = spawnToken(result, at.x, at.y);
    const isNew = discover(result);
    if (isNew) {
      showToast("New! " + ELEMENTS[result].emoji + " " + ELEMENTS[result].name);
    }
    return fresh;
  }

  // ----- toast ---------------------------------------------------------
  let toastTimer = null;
  function showToast(msg) {
    toast.textContent = msg;
    toast.classList.add("show");
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => toast.classList.remove("show"), 1600);
  }

  // ----- buttons -------------------------------------------------------
  document.getElementById("clear-board").addEventListener("click", () => {
    board.querySelectorAll(".token").forEach((t) => t.remove());
    hint.style.display = "";
  });

  document.getElementById("reset").addEventListener("click", () => {
    discovered = new Set(STARTERS);
    saveDiscovered();
    renderPalette();
    board.querySelectorAll(".token").forEach((t) => t.remove());
    hint.style.display = "";
    showToast("Back to the beginning ✨");
  });

  // ----- go ------------------------------------------------------------
  renderPalette();
})();
