// Draw in a 543 × 181 pixel grid. Keep the backdrop at double resolution.
(() => {
  const canvas = document.querySelector("#landscape");
  const ctx = canvas.getContext("2d");
  const scene = new Image();
  const reduced = matchMedia("(prefers-reduced-motion: reduce)");
  let visible = false,
    timer,
    frame = 0;
  ctx.scale(2, 2);
  function pixel(x, y, w, h, color) {
    ctx.fillStyle = color;
    ctx.fillRect(Math.round(x), Math.round(y), w, h);
  }
  const windows = [
    [376, 100],
    [385, 100],
    [395, 100],
    [420, 84],
    [447, 84],
    [459, 84],
    [470, 91],
  ];
  const stars = [
    [317, 19],
    [354, 32],
    [380, 10],
    [495, 18],
    [512, 42],
    [293, 48],
  ];
  // Hand-drawn flutter frames for the trailing edge of the cloak.
  const hems = [
    [0, -1, -2, -2, -1, 0, 0],
    [1, 0, -1, -2, -2, -1, 0],
    [2, 1, 0, -1, -1, -1, 0],
    [1, 1, 1, 0, 0, 0, 0],
    [0, 1, 1, 1, 1, 0, 0],
    [-1, -1, 0, 1, 1, 1, 0],
    [-2, -2, -1, 0, 0, 0, 0],
    [-1, -2, -2, -1, -1, 0, 0],
  ];
  function draw() {
    ctx.drawImage(scene, 0, 0, 543, 181);
    if (reduced.matches) return;
    const t = frame++;
    const hem = hems[Math.floor(t / 2) % hems.length];
    hem.forEach((dy, i) => {
      const y = 109 + dy;
      pixel(243 + i * 2, y, 2, 1, i < 3 ? "#7e1536" : "#ca3844");
      pixel(243 + i * 2, y + 1, 2, 1, "#50102f");
      pixel(244 + i * 2, 117 + hem[6 - i], 2, 1, "#390d32");
    });
    // Move a pinpoint highlight down the blade.
    const glint = t % 37;
    if (glint < 14) {
      const x = 308 + glint * 0.67,
        y = 120 + glint;
      pixel(x - 1, y, 3, 1, "#fff195");
      pixel(x, y - 1, 1, 3, "#fffada");
    }
    for (let i = 0; i < 13; i++) {
      const age = (t + 19 * i) % 48;
      const x = 280 + ((i * 31) % 74) - age * 0.24 + Math.sin(age / 5 + i);
      pixel(
        x,
        136 - age * 0.56 - (i % 5),
        1,
        1,
        age < 23 ? "#ffcf74" : "#eb804891",
      );
    }
    for (let i = 0; i < 25; i++) {
      const phase = t / 5 + i * 3;
      const x = 405 + ((i * 37) % 49) + 4 * Math.sin(phase);
      const y = 137 + ((i * 13) % 33);
      pixel(
        x,
        y,
        Math.round(5 + 4 * Math.cos(phase)),
        1,
        i % 3 ? "#ffd980a6" : "#7f397eaa",
      );
    }
    windows.forEach(([x, y], i) => {
      if ((t + 13 * i) % 61 < 19) pixel(x, y, 1, 2, "#fff0a0");
    });
    stars.forEach(([x, y], i) => {
      const age = (t + i * 17) % 70;
      if (age < 10) pixel(x, y, 1, 1, "#fff6bd");
      if (age < 5) {
        pixel(x - 1, y, 3, 1, "#ffdda6");
        pixel(x, y - 1, 1, 3, "#fff6bd");
      }
    });
    // A small flock crosses the moon, then leaves the sky clear.
    for (let i = 0; i < 3; i++) {
      const x = 368 + (t % 320) + i * 9;
      if (x > 501) continue;
      const y =
        36 - i * 5 - Math.floor((x - 368) / 7) + Math.sin((t + i * 3) / 8);
      const wing = [-1, 0, 1, 0][(t + i) % 4];
      pixel(x, y, 1, 1, "#201538");
      for (const sign of [-1, 1]) {
        pixel(x + sign, y - 1, 1, 1, "#201538");
        pixel(x + sign * 2, y - 1 + wing, 1, 1, "#201538");
      }
    }
  }
  function sync() {
    clearInterval(timer);
    if (!scene.naturalWidth) return;
    draw();
    if (visible && !document.hidden && !reduced.matches)
      timer = setInterval(draw, 125);
  }
  new IntersectionObserver(([entry]) => {
    visible = entry.isIntersecting;
    sync();
  }).observe(canvas);
  document.addEventListener("visibilitychange", sync);
  reduced.addEventListener("change", sync);
  scene.onload = sync;
  scene.src = "citadel.webp";
})();
