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
  const candles = [
    [202, 131],
    [212, 131],
    [246, 151],
    [363, 157],
  ];
  const stars = [
    [280, 18],
    [334, 26],
    [367, 9],
    [510, 32],
    [291, 42],
  ];
  const flutter = [0, -1, -2, -2, -1, 0, 1, 1];
  function draw() {
    ctx.drawImage(scene, 0, 0, 543, 181);
    if (reduced.matches) return;
    const t = frame++;
    // Two narrow strips of frayed cloth trailing behind the cape.
    for (let i = 0; i < 9; i++) {
      const dy = flutter[(Math.floor(t / 2) + i) % 8];
      pixel(221 - i, 110 + Math.round((dy * i) / 8), 1, 1, "#4c1423");
      pixel(234 - i, 123 + Math.round((dy * i) / 8), 1, 1, "#421324");
    }
    candles.forEach(([x, y], i) => {
      const phase = (t + i * 3) % 8;
      const h = 3 + Math.abs(flutter[phase]);
      pixel(x, y - h, 2, h, "#ffa12cb0");
      pixel(x + (phase < 4 ? 0 : 1), y - h - 1, 1, h, "#fff3ac");
    });
    const glint = t % 56;
    if (glint < 22) {
      const x = 321 + glint * 0.64,
        y = 126 + glint;
      pixel(x - 1, y, 3, 1, "#ffffff");
      pixel(x, y - 1, 1, 3, "#e5faff");
    }
    for (let i = 0; i < 9; i++) {
      const age = (t + 19 * i) % 48;
      const x = 204 + ((i * 31) % 50) - age * 0.24 + Math.sin(age / 5 + i);
      pixel(
        x,
        147 - age * 0.56 - (i % 5),
        1,
        1,
        age < 23 ? "#ffcf74" : "#eb804891",
      );
    }
    // Silver streaks in the two waterfalls.
    for (const [x, y] of [
      [405, 121],
      [484, 135],
    ]) {
      for (let j = 0; j < 5; j++) {
        pixel(x + (j % 4), y + ((t + j * 9) % 25), 1, 3, "#b3deff45");
      }
    }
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
      pixel(x, y, 1, 1, "#0c1423");
      for (const sign of [-1, 1]) {
        pixel(x + sign, y - 1, 1, 1, "#0c1423");
        pixel(x + sign * 2, y - 1 + wing, 1, 1, "#0c1423");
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
  scene.src = "cathedral.webp";
})();
