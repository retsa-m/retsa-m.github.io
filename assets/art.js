// art: ランダム / art_color: ランダム の模様を、ページを開くたびに変える
const colors = ["#e5737d", "#f0a3c0", "#f0a868", "#ead27a", "#8cc9a1", "#8fbfe8", "#6f8fe0", "#b59be6", "#e4e4e4"];
const pick = (n) => Math.floor(Math.random() * n);
const shuffle = (list) => {
  for (let i = list.length - 1; i > 0; i--) {
    const j = pick(i + 1);
    [list[i], list[j]] = [list[j], list[i]];
  }
  return list;
};
for (const svg of document.querySelectorAll("svg[data-random]")) {
  if (svg.dataset.random.includes("color")) {
    shuffle(colors).slice(0, 2).forEach((color, i) => svg.style.setProperty(`--a${i}`, color));
  }
  if (svg.dataset.random.includes("shape")) {
    const slots = shuffle(Array.from({ length: 23 }, (_, i) => i));
    svg.querySelectorAll("rect").forEach((line, i) => line.setAttribute("x", slots[i] * 10.6));
  }
}
