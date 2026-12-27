document.querySelectorAll("[data-menu]").forEach((button) => {
  button.addEventListener("click", () => {
    const nav = document.getElementById(button.getAttribute("aria-controls"));
    const open = nav.classList.toggle("open");
    button.setAttribute("aria-expanded", open ? "true" : "false");
  });
});

function renderBoard(target, values, options = {}) {
  const given = options.given || "";
  const focus = options.focus ?? -1;
  const highlight = new Set(options.highlight || []);
  const pencils = options.pencils || null;
  target.innerHTML = "";
  for (let i = 0; i < 81; i += 1) {
    const cell = document.createElement("div");
    const value = values[i] && values[i] !== "0" ? values[i] : "";
    cell.className = "cell";
    if (given[i] && given[i] !== "0") cell.classList.add("given");
    else if (value && options.solved) cell.classList.add("solved");
    if (i === focus) cell.classList.add("focus");
    if (highlight.has(i)) cell.classList.add("hl");
    if (!value && pencils) {
      const marks = pencils[i] || "123456789";
      cell.innerHTML = `<div class="pencil">${[1,2,3,4,5,6,7,8,9].map((n) => `<span>${marks.includes(String(n)) ? n : ""}</span>`).join("")}</div>`;
    } else {
      cell.textContent = value;
    }
    target.appendChild(cell);
  }
}

document.querySelectorAll("[data-board]").forEach((board) => {
  const pencils = board.dataset.pencils ? JSON.parse(board.dataset.pencils) : null;
  renderBoard(board, board.dataset.board, {
    given: board.dataset.given || "",
    solved: board.dataset.solved === "true",
    focus: board.dataset.focus ? Number(board.dataset.focus) : -1,
    highlight: board.dataset.highlight ? board.dataset.highlight.split(",").map(Number) : [],
    pencils: pencils || (board.dataset.walkthrough === "true" ? [] : null),
  });
});
