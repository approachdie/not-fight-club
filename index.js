const input = document.querySelector(".nickname");
const btn = document.querySelector(".saveBtn");
const popup = document.querySelector(".popup");
const fightBtn = document.querySelector(".fight-btn");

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
  const nickSpan = document.getElementById("nick");
  if (!nickSpan) return;
  const saved = localStorage.getItem("userNick");
  nickSpan.textContent = saved ? saved : "guest";
});
