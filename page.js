const menu = document.querySelector("#menu");
const navigation = document.querySelector("#navigation");
menu.hidden = false;
menu.addEventListener("click", () => {
  menu.setAttribute("aria-expanded", menu.getAttribute("aria-expanded") !== "true");
});
navigation.addEventListener("click", () => menu.setAttribute("aria-expanded", "false"));
document.addEventListener("keydown", (event) => {
  if (event.key === "Escape" && menu.getAttribute("aria-expanded") === "true") {
    menu.setAttribute("aria-expanded", "false");
    menu.focus();
  }
});

const talks = [...document.querySelectorAll(".agenda details")];
const expand = document.querySelector("#expand");
expand.hidden = false;
function updateExpand() {
  const allOpen = talks.every(talk => talk.open);
  expand.textContent = allOpen ? "Collapse all" : "Expand all";
  expand.classList.toggle("collapse", allOpen);
}
talks.forEach(talk => talk.addEventListener("toggle", updateExpand));
expand.addEventListener("click", () => {
  const open = talks.some(talk => !talk.open);
  talks.forEach(talk => talk.open = open);
});

const mascot = document.querySelector(".mascot");
const greeting = document.querySelector("#greeting");
const greetings = ["Bonjour !", "Hallo!", 'puts "Hello!"', "Waffle break?"];
let nextGreeting = 0;
let clearGreeting;
mascot.disabled = false;
mascot.addEventListener("click", () => {
  greeting.textContent = greetings[nextGreeting];
  nextGreeting = (nextGreeting + 1) % greetings.length;
  clearTimeout(clearGreeting);
  clearGreeting = setTimeout(() => greeting.textContent = "", 2400);
});
