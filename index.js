const input = document.querySelector(".nickname");
const btn = document.querySelector(".saveBtn");
const popup = document.querySelector(".popup");
const fightBtn = document.querySelector(".fight-btn");
// const editBtn = document.querySelector(".edit-btn");

if (!btn) {
  console.log("d");
} else {
  btn.addEventListener("click", (e) => {
    e.preventDefault();
    const nick = input.value.trim();
    if (!nick) {
      alert("Введите ник");
      return;
    }
    localStorage.setItem("userNick", nick);
    popup.classList.toggle("hidden");
    fightBtn.classList.toggle("hidden");
    alert("Ник сохранён");
  });
}

const nick = localStorage.getItem("userNick");

document.addEventListener("DOMContentLoaded", () => {
  const nickSpan = document.querySelector(".nick");
  if (!nickSpan) return;
  const saved = localStorage.getItem("userNick");
  nickSpan.textContent = saved ? saved : "guest";
});

document.addEventListener("DOMContentLoaded", () => {
  const block = document.querySelector(".nick-edit");
  if (!block) return;

  const textEl = document.querySelector(".nick");
  const editBtn = document.querySelector(".edit-btn");

  const saved = localStorage.getItem("userNick");
  // if (saved) textEl.textContent = saved;
  if (saved && textEl) textEl.textContent = saved;
  let editing = false;

  editBtn.addEventListener("click", () => {
    if (!editing) {
      const input = document.createElement("input");
      const old = textEl.textContent;
      editBtn.textContent = "Save";
      editBtn.classList.add("save");
      input.type = "text";
      input.value = old;
      input.id = "nick-input";
      input.maxLength = 30;

      block.innerHTML = "";
      block.appendChild(input);

      input.focus();
      editing = true;

      block._currentInput = input;
    } else {
      const input = block._currentInput;
      if (!input) return;

      const newVal = input.value.trim();
      const span = document.createElement("span");
      span.className = "nick";
      span.textContent = newVal || "Guest";

      block.innerHTML = "";
      block.appendChild(span);

      textEl = span;
      localStorage.setItem("userNick", newVal);
      editBtn.textContent = "Edit";
      editBtn.classList.remove("save");
      editing = false;
      delete block._currentInput;
    }
  });
});
