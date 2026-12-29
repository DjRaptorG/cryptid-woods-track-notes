// Cryptid Woods track notes: small interactive bits.

// 02: synth drone for the track bed hum (Web Audio, no libraries needed)
(function () {
  const btn = document.getElementById("drone");
  const status = document.getElementById("droneStatus");
  let ctx = null;
  let osc = null;
  let gain = null;

  function start() {
    ctx = ctx || new (window.AudioContext || window.webkitAudioContext)();
    osc = ctx.createOscillator();
    gain = ctx.createGain();
    const lfo = ctx.createOscillator();
    const lfoGain = ctx.createGain();
    osc.type = "sawtooth";
    osc.frequency.value = 55;
    lfo.frequency.value = 0.15;
    lfoGain.gain.value = 3;
    lfo.connect(lfoGain);
    lfoGain.connect(osc.frequency);
    gain.gain.value = 0.0;
    gain.gain.linearRampToValueAtTime(0.06, ctx.currentTime + 1.5);
    osc.connect(gain);
    gain.connect(ctx.destination);
    osc.start();
    lfo.start();
  }

  function stop() {
    if (!osc || !gain) return;
    gain.gain.linearRampToValueAtTime(0.0, ctx.currentTime + 0.6);
    const old = osc;
    setTimeout(() => { try { old.stop(); } catch (e) {} }, 700);
    osc = null;
    gain = null;
  }

  btn.addEventListener("click", () => {
    const on = btn.getAttribute("aria-pressed") === "true";
    if (on) {
      stop();
      btn.setAttribute("aria-pressed", "false");
      btn.textContent = "Play the drone";
      status.textContent = "Drone: off";
    } else {
      start();
      btn.setAttribute("aria-pressed", "true");
      btn.textContent = "Stop the drone";
      status.textContent = "Drone: humming along the track bed";
    }
  });
})();

// 03: streak counter, saved in localStorage
(function () {
  const out = document.getElementById("streakCount");
  const add = document.getElementById("streakAdd");
  const reset = document.getElementById("streakReset");
  let count = parseInt(localStorage.getItem("cw-streaks") || "0", 10);
  if (isNaN(count)) count = 0;
  out.textContent = count;

  add.addEventListener("click", () => {
    count += 1;
    out.textContent = count;
    localStorage.setItem("cw-streaks", String(count));
  });

  reset.addEventListener("click", () => {
    count = 0;
    out.textContent = count;
    localStorage.setItem("cw-streaks", "0");
  });
})();

// 05: sketch shapes, mark which look square-cut
(function () {
  const wrap = document.getElementById("shapes");
  const counter = document.getElementById("squareCount");
  const labels = ["Block 1", "Block 2", "Block 3", "Block 4", "Block 5", "Block 6"];
  let marked = 0;

  labels.forEach((label) => {
    const b = document.createElement("button");
    b.className = "shape";
    b.type = "button";
    b.textContent = label;
    b.setAttribute("aria-pressed", "false");
    b.addEventListener("click", () => {
      const isOn = b.classList.toggle("square-cut");
      b.setAttribute("aria-pressed", String(isOn));
      marked += isOn ? 1 : -1;
      counter.textContent = marked;
    });
    wrap.appendChild(b);
  });
})();
