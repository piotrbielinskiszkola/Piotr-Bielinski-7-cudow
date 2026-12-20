(() => {
  const toggle = document.querySelector(".menu-toggle");
  const menu = document.querySelector("#menu");
  if (toggle && menu) {
    const closeMenu = () => {
      toggle.setAttribute("aria-expanded", "false");
      menu.classList.remove("open");
    };
    toggle.addEventListener("click", () => {
      const open = toggle.getAttribute("aria-expanded") !== "true";
      toggle.setAttribute("aria-expanded", String(open));
      menu.classList.toggle("open", open);
    });
    menu.addEventListener("click", event => {
      if (event.target.closest("a")) closeMenu();
    });
    document.addEventListener("keydown", event => {
      if (event.key === "Escape") closeMenu();
    });
    window.matchMedia("(min-width: 600px)").addEventListener("change", closeMenu);
  }

  const data = document.querySelector("#gallery-data");
  const image = document.querySelector("#gallery-image");
  if (data && image) {
    const slides = JSON.parse(data.textContent);
    slides[0].image = "giza-panorama.jpg";
    slides[0].kind = "Panorama piramid w Gizie";
    const title = document.querySelector("#gallery-title");
    const place = document.querySelector("#gallery-place");
    const description = document.querySelector("#gallery-description");
    const dots = document.querySelector("#gallery-dots");
    const pause = document.querySelector("#gallery-pause");
    let index = 0;
    let playing = !window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    let timer;
    const buttons = slides.map((slide, i) => {
      const button = document.createElement("button");
      button.type = "button";
      button.className = "dot";
      button.setAttribute("aria-label", "Pokaż: " + slide.title);
      button.addEventListener("click", () => {
        show(i);
        restart();
      });
      dots.append(button);
      return button;
    });
    function show(i) {
      index = (i + slides.length) % slides.length;
      const slide = slides[index];
      image.src = "media/" + slide.image;
      image.alt = slide.kind;
      title.textContent = slide.title;
      place.textContent = slide.place;
      description.textContent = slide.desc;
      buttons.forEach((button, n) => {
        button.classList.toggle("active", n === index);
        button.setAttribute("aria-pressed", String(n === index));
      });
    }
    function restart() {
      window.clearInterval(timer);
      if (playing) timer = window.setInterval(() => show(index + 1), 5500);
      pause.textContent = playing ? "Ⅱ" : "▶";
      pause.setAttribute("aria-label", playing ? "Wstrzymaj galerię" : "Uruchom galerię");
    }
    document.querySelector("#gallery-prev").addEventListener("click", () => {
      show(index - 1);
      restart();
    });
    document.querySelector("#gallery-next").addEventListener("click", () => {
      show(index + 1);
      restart();
    });
    pause.addEventListener("click", () => {
      playing = !playing;
      restart();
    });
    show(0);
    restart();
  }

  const form = document.querySelector("#survey-form");
  if (form) {
    const message = document.querySelector("#form-message");
    form.addEventListener("submit", event => {
      event.preventDefault();
      const values = new FormData(form);
      message.textContent = "Dziękujemy, " + values.get("imie") + "! Wybrany cud – " + values.get("cud") + ".";
    });
    form.addEventListener("reset", () => { message.textContent = ""; });
  }
})();
