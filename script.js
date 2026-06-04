const header = document.querySelector("[data-header]");
const scenePanel = document.querySelector("[data-scene-panel]");
const sceneButtons = document.querySelectorAll("[data-scene]");

const scenes = {
  bookstore: {
    label: "Scene 01",
    title: "午後書店裡的短暫停留",
    body: "角色在書架間交換彼此未說出口的生活狀態，情感從一本被共同拿起的書開始。",
    background:
      "linear-gradient(180deg, rgba(9, 45, 52, 0.08), rgba(9, 45, 52, 0.88)), radial-gradient(circle at 28% 22%, rgba(242, 185, 91, 0.9) 0 8%, transparent 8.5%), linear-gradient(135deg, #8fb8b1, #d89067 48%, #104d55)"
  },
  alley: {
    label: "Scene 02",
    title: "雨後巷弄與一段散步",
    body: "霓虹、積水與老公寓窗光交錯，城市的安靜縫隙讓兩個人第一次願意慢下來。",
    background:
      "linear-gradient(180deg, rgba(9, 45, 52, 0.04), rgba(9, 45, 52, 0.9)), radial-gradient(circle at 70% 22%, rgba(111, 159, 178, 0.88) 0 9%, transparent 9.5%), linear-gradient(135deg, #234f5a, #7b978e 46%, #c65d45)"
  },
  ferry: {
    label: "Scene 03",
    title: "夏日渡口的最後一班船",
    body: "水面反光與遠處城市天際線互相拉扯，渡口成為選擇留下或離開的情感分界。",
    background:
      "linear-gradient(180deg, rgba(9, 45, 52, 0.02), rgba(9, 45, 52, 0.88)), radial-gradient(circle at 46% 28%, rgba(255, 202, 130, 0.92) 0 10%, transparent 10.5%), linear-gradient(135deg, #d86a4a, #6f9fb2 48%, #084f50)"
  }
};

function updateHeader() {
  header.classList.toggle("is-scrolled", window.scrollY > 24);
}

function updateScene(name) {
  const scene = scenes[name];
  if (!scene) return;

  sceneButtons.forEach((button) => {
    const isActive = button.dataset.scene === name;
    button.classList.toggle("is-active", isActive);
    button.setAttribute("aria-selected", String(isActive));
  });

  scenePanel.style.background = scene.background;
  scenePanel.innerHTML = `
    <p class="scene-label">${scene.label}</p>
    <h3>${scene.title}</h3>
    <p>${scene.body}</p>
  `;
}

window.addEventListener("scroll", updateHeader, { passive: true });
sceneButtons.forEach((button) => {
  button.addEventListener("click", () => updateScene(button.dataset.scene));
});

updateHeader();
