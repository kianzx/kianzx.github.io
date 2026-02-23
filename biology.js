const hormoneCards = document.querySelectorAll('.card2');
hormoneCards.forEach(card => {
  card.addEventListener('click', () => {
    card.classList.toggle('flipped');
  });
});


  const buttons = document.querySelectorAll(".tab-btn");
  const contents = document.querySelectorAll(".tab-content");

  buttons.forEach(btn => {
    btn.addEventListener("click", () => {
      buttons.forEach(b => b.classList.remove("active"));
      contents.forEach(c => c.classList.remove("active"));

      btn.classList.add("active");
      document.getElementById(btn.dataset.tab).classList.add("active");
    });
  });



  document.querySelectorAll('a[href^="#"]').forEach(anchor => {
  anchor.addEventListener("click", function (e) {
    e.preventDefault();

    const targetId = this.getAttribute("href");
    const target = document.querySelector(targetId);

    if (!target) return;

    const headerOffset = 100; // ndrysho sipas header-it
    const elementPosition = target.getBoundingClientRect().top;
    const offsetPosition = elementPosition + window.pageYOffset - headerOffset;

    window.scrollTo({
      top: offsetPosition,
      behavior: "smooth"
    });
  });
});


function connectLine(organId, infoId, lineId) {
    const organ = document.getElementById(organId);
    const info = document.getElementById(infoId);
    const line = document.getElementById(lineId);
    const container = document.querySelector('.body-container');
    const cRect = container.getBoundingClientRect();

    const oRect = organ.getBoundingClientRect();
    const iRect = info.getBoundingClientRect();

    const x1 = oRect.left + oRect.width/2 - cRect.left;
    const y1 = oRect.top + oRect.height/2 - cRect.top;
    const x2 = iRect.left + iRect.width/2 - cRect.left;
    const y2 = iRect.top + iRect.height/2 - cRect.top;

    const length = Math.hypot(x2 - x1, y2 - y1);
    const angle = Math.atan2(y2 - y1, x2 - x1) * 180 / Math.PI;

    line.style.width = length + "px";
    line.style.top = y1 + "px";
    line.style.left = x1 + "px";
    line.style.transform = `rotate(${angle}deg)`;
}

const organs = [
  'hypothalamus','pituitary','pineal','thyroid','parathyroid',
  'adrenal','pancreas','ovaries','testes','thymus'
];

window.addEventListener('load', () => organs.forEach(id => connectLine(id, `info-${id}`, `line-${id}`)));
window.addEventListener('resize', () => organs.forEach(id => connectLine(id, `info-${id}`, `line-${id}`)));


