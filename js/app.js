const resourceNames = [
  "Getting Started",
  "UI Components",
  "Design Systems",
  "Templates & Kits",
  "Code Examples",
  "Animation Library",
  "Accessibility Guide",
  "Performance Guide",
  "Best Practices",
  "Community Resources"
];

const hint = document.querySelector(".hint");
const lists = [...document.querySelectorAll(".resource-list")];
let activeResource = "";

function selectResource(name) {
  activeResource = name;
  document.querySelectorAll(".resource-list a").forEach(link => {
    const selected = link.dataset.resource === name;
    link.classList.toggle("selected", selected);
    if (selected) link.setAttribute("aria-current", "true");
    else link.removeAttribute("aria-current");
  });
  hint.textContent = `${name} selected · ${resourceNames.indexOf(name) + 1} of ${resourceNames.length} resources`;
}

lists.forEach(list => {
  list.querySelectorAll("a").forEach(link => {
    link.addEventListener("click", event => {
      event.preventDefault();
      selectResource(link.dataset.resource);
    });
    link.addEventListener("mouseenter", () => {
      hint.textContent = `Previewing: ${link.dataset.resource}`;
    });
    link.addEventListener("mouseleave", () => {
      hint.textContent = activeResource
        ? `${activeResource} selected · ${resourceNames.indexOf(activeResource) + 1} of ${resourceNames.length} resources`
        : "SELECT OR HOVER OVER A RESOURCE TO PREVIEW IT";
    });
    link.addEventListener("focus", () => {
      hint.textContent = `Previewing: ${link.dataset.resource}`;
    });
    link.addEventListener("blur", () => {
      hint.textContent = activeResource
        ? `${activeResource} selected · ${resourceNames.indexOf(activeResource) + 1} of ${resourceNames.length} resources`
        : "SELECT OR HOVER OVER A RESOURCE TO PREVIEW IT";
    });
  });
});
