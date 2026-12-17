import * as T from "./three.module.min.js";
const $ = (x) => document.querySelector(x),
  data = await (await fetch("/data.json")).json();
const r = new T.WebGLRenderer({ antialias: true }),
  s = new T.Scene(),
  cam = new T.PerspectiveCamera(59, 1, 0.03, 150),
  rig = new T.Group();
r.xr.enabled = true;
r.setPixelRatio(Math.min(devicePixelRatio, 1.6));
document.body.append(r.domElement);
s.add(rig);
rig.add(cam);
cam.position.y = 1.56;
rig.position.z = 3.5;
cam.rotation.order = "YXZ";
cam.rotation.x = -0.12;
onresize = () => {
  cam.aspect = innerWidth / innerHeight;
  cam.updateProjectionMatrix();
  r.setSize(innerWidth, innerHeight);
};
onresize();
s.background = new T.Color(0xffdfad);
s.fog = new T.FogExp2(0xffe6be, 0.018);
s.add(new T.HemisphereLight(0xfff7ed, 0xb5a3a2, 1.85));
let sun = new T.DirectionalLight(0xffdeb1, 2.1);
sun.position.set(4, 7, 2);
s.add(sun);
const cube = new T.BoxGeometry(),
  sphere = new T.SphereGeometry(1, 28, 18),
  cyl = new T.CylinderGeometry(1, 1, 1, 56),
  mats = new Map();
function mesh(g, c, x, y, z, w, h, d, p = s) {
  if (!mats.has(c))
    mats.set(c, c.isMaterial ? c : new T.MeshStandardMaterial({ color: c }));
  let o = new T.Mesh(g, mats.get(c));
  o.position.set(x, y, z);
  o.scale.set(w, h, d);
  p.add(o);
  return o;
}
const box = (...a) => mesh(cube, ...a),
  ball = (...a) => mesh(sphere, ...a),
  disc = (...a) => mesh(cyl, ...a),
  flat = (color) => new T.MeshBasicMaterial({ color });
let seed = 27;
function rand() {
  seed = (seed * 16807) % 2147483647;
  return seed / 2147483647;
}
const sky = new T.ShaderMaterial({
  side: T.BackSide,
  depthWrite: false,
  vertexShader:
    "varying vec3 v; void main(){v=position;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}",
  fragmentShader:
    "varying vec3 v;void main(){float h=max(0.,normalize(v).y);gl_FragColor=vec4(mix(vec3(1.,.857,.675),vec3(.29,.69,.86),smoothstep(0.,.48,h)),1.);}",
});
ball(sky, 0, 0, 0, 110, 110, 110);
ball(flat(0xfff9cf), 9, 12, -50, 3, 3, 3);
box(0x4197a7, 0, -2, 0, 170, 0.1, 170);
for (let i = 0; i < 46; i++)
  ball(
    i % 2 ? 0x52899a : 0x377886,
    rand() * 115 - 57,
    -4,
    -30 - rand() * 30,
    6 + rand() * 9,
    4 + rand() * 7,
    6,
  );
for (let i = 0; i < 155; i++)
  box(
    i % 4 ? 0x8ac5bd : 0xffe8a3,
    rand() * 55 - 24,
    -1.93,
    -rand() * 30 - 5,
    rand() * 2,
    0.013,
    0.06,
  );
ball(0xc2a678, 13, -2.35, -15, 8.7, 1.12, 8);
for (let i = 0; i < 32; i++) {
  let a = i * 0.192,
    x = 13 + 7.8 * Math.cos(a),
    z = -15 + 6.8 * Math.sin(a);
  ball(0x43735a, x, -1.1, z, 0.61, 0.72 + rand(), 0.64);
}
for (let i = 0; i < 50; i++) {
  let h = rand() * 3.7 + 1,
    x = rand() * 12 + 6,
    z = -10 - rand() * 10;
  box(i % 3 ? 0xe8c7aa : 0xc18364, x, h / 2 - 2, z, 1, h, 1.2);
  box(0x457283, x, h - 2.4, z, 1.01, 0.18, 1.21);
}
for (let [x, z] of [
  [-4, -14],
  [4, -20],
  [-10, -22],
]) {
  ball(0x633e32, x, -1.8, z, 1, 0.21, 0.35);
  box(0xfef5db, x, -0.66, z, 0.045, 2.4, 0.045);
  let g = new T.BufferGeometry();
  g.setAttribute(
    "position",
    new T.Float32BufferAttribute([0, 0, 0, 1, 0, 0, 0, 2, 0], 3),
  );
  let sail = flat(0xfffbdf);
  sail.side = T.DoubleSide;
  mesh(g, sail, x, -1.5, z, 1, 1, 1);
}
const dark = 0x203339,
  oak = 0xad7451,
  cream = 0xf4e5ce;
for (let j = 0; j < 32; j++)
  box(
    [0xaf8367, 0xb88b6c, 0xb28262][j % 3],
    0,
    -0.06,
    -3.8 + j * 0.32,
    10,
    0.11,
    0.317,
  );
box(cream, 0, 3.78, 1, 10, 0.16, 10);
box(dark, 0, 1.85, 6, 10, 3.7, 0.1);
for (let a of [-1, 1]) {
  box(0x315158, 5 * a, 1.85, 1, 0.1, 3.7, 10);
  for (let j = 0; j < 32; j++)
    box(oak, 4.91 * a, 1.85, -4 + j * 0.32, 0.13, 3.7, 0.135);
  for (let j = 0; j < 9; j++)
    box(oak, a * (3.78 + j * 0.15), 1.85, -3.93, 0.117, 3.7, 0.24);
  box(dark, 3.65 * a, 1.85, -4, 0.1, 3.7, 0.1);
  for (let j = 0; j < 3; j++) {
    let x = a * (2.35 + j * 0.45),
      y = 2.85 + rand() * 0.43;
    box(dark, x, (y + 3.7) / 2, -1, 0.018, 3.7 - y, 0.018);
    disc(0xb5864b, x, y, -1, 0.17, 0.19, 0.17);
    disc(flat(0xfff2c4), x, y - 0.1, -1, 0.158, 0.015, 0.158);
  }
  disc(cream, a * 3, 0.36, -2.35, 0.35, 0.72, 0.35);
  for (let j = 0; j < 22; j++) {
    let leaf = ball(
      j % 2 ? 0x256250 : 0x478059,
      a * 3,
      0.86 + rand() * 0.6,
      -2.35,
      0.105,
      0.45 + rand() * 0.45,
      0.075,
    );
    leaf.rotation.set(rand() - 0.5, j, rand() * 2 - 1);
  }
}
for (let x of [-2.1, 2.1]) box(dark, x, 1.85, -4, 0.055, 3.7, 0.07);
box(dark, 0, 0.18, -4, 10, 0.36, 0.12);
box(oak, 0, 0.38, -4, 10, 0.08, 0.4);
disc(0x35565b, 0, 0.005, 0, 2.66, 0.02, 2.16);
function shade(x, y, z, w, d) {
  for (let j = 0; j < 6; j++) {
    let m = new T.MeshBasicMaterial({
      color: 0x221713,
      transparent: true,
      opacity: 0.078,
      depthWrite: false,
    });
    let a = mesh(
      new T.CircleGeometry(1, 48),
      m,
      x,
      y + j * 0.0001,
      z,
      w * (1 - j * 0.08),
      d * (1 - j * 0.08),
      1,
    );
    a.rotation.x = -Math.PI / 2;
  }
}
shade(-0.19, 0.019, -0.15, 2.23, 1.49);
for (let a of [-1, 1]) {
  shade(a * 0.97 - 0.065, 0.875, -0.23, 0.28, 0.19);
  shade(a * 3, 0.002, -2.36, 0.66, 0.53);
  shade(a * 0.94, 0.874, -0.79, 0.6, 0.28);
}
shade(0, 0.874, 0, 0.53, 0.37);
disc(dark, 0, 0.39, 0, 0.58, 0.78, 0.46);
disc(0x814c33, 0, 0.78, 0, 1.89, 0.14, 1.12);
disc(0xcf9665, 0, 0.858, 0, 1.9, 0.027, 1.13);
disc(dark, 0, 0.89, 0, 0.34, 0.055, 0.26);
for (let a of [-1, 1]) {
  disc(0x996244, a * 0.97, 0.878, -0.19, 0.19, 0.009, 0.16);
  disc(cream, a * 0.97, 0.973, -0.19, 0.105, 0.19, 0.105);
  disc(0x593b2f, a * 0.97, 1.07, -0.19, 0.09, 0.005, 0.09);
  mesh(
    new T.TorusGeometry(0.067, 0.016, 8, 24),
    cream,
    a * 1.07,
    0.98,
    -0.19,
    1,
    1,
    1,
  );
}
function panel(w, h, x, y, z, width, p = s) {
  let canvas = document.createElement("canvas");
  canvas.width = w;
  canvas.height = h;
  let map = new T.CanvasTexture(canvas);
  map.colorSpace = T.SRGBColorSpace;
  let o = mesh(
    new T.PlaneGeometry(),
    new T.MeshBasicMaterial({ map, transparent: true }),
    x,
    y,
    z,
    width,
    (width * h) / w,
    1,
    p,
  );
  o.ctx = canvas.getContext("2d");
  return o;
}
data.push({ name: "Дот" }, { name: "Новичок" });
const colors = ["#ffac75", "#82ffe5", "#b6caff", "#ffe295"];
let notes = { tasks: [] };
const bots = data.map((d, i) => {
  let x = [-1.78, 0.6, -0.6, 1.78][i],
    c = [0xf87742, 0x19a79d, 0x425fb1, 0xe7ad31][i];
  let start = s.children.length;
  disc(dark, x, 0.42, -1.23, 0.42, 0.82, 0.39);
  ball(c, x, 1.05, -1.18, 0.395, 0.45, 0.28);
  for (let j of [-1, 1]) {
    ball(c, x + j * 0.345, 1.02, -0.94, 0.129, 0.13, 0.32);
    ball(cream, x + j * 0.345, 0.98, -0.69, 0.125, 0.105, 0.14);
  }
  let head = new T.Group();
  s.add(head);
  head.position.set(x, 1.62, -1.13);
  ball(i ? cream : c, 0, 0, 0, 0.41, 0.365, 0.34, head);
  ball(0x122638, 0, 0, 0.14, 0.368, 0.294, 0.26, head);
  for (let j of [-1, 1]) {
    ball(
      flat(i ? 0x69ffe8 : 0xffd394),
      j * 0.137,
      0.045,
      0.388,
      0.033,
      0.057,
      0.018,
      head,
    );
    if (!i) ball(dark, j * 0.402, 0, 0, 0.085, 0.167, 0.14, head);
  }
  if (i === 1) {
    disc(c, 0, 0.27, 0, 0.45, 0.046, 0.37, head);
    ball(c, 0, 0.3, 0, 0.34, 0.16, 0.3, head);
    ball(cream, 0, 0.37, 0.232, 0.055, 0.055, 0.055, head);
  } else if (!i) {
    let arc = mesh(
      new T.TorusGeometry(0.414, 0.036, 10, 42, Math.PI),
      dark,
      0,
      0,
      0,
      1,
      1,
      1,
      head,
    );
  }
  if (i === 2) {
    for (let a of [-1, 1])
      mesh(
        new T.TorusGeometry(0.107, 0.012, 8, 40),
        0xd7ad62,
        a * 0.139,
        0.05,
        0.4,
        1,
        1,
        1,
        head,
      );
    box(0xd7ad62, 0, 0.055, 0.403, 0.077, 0.014, 0.014, head);
    box(cream, x, 1.2, -0.91, 0.13, 0.27, 0.042);
    box(dark, x, 1.18, -0.88, 0.057, 0.19, 0.03);
  }
  if (i === 3) {
    box(dark, 0, 0.38, 0, 0.025, 0.13, 0.025, head);
    ball(c, 0, 0.457, 0, 0.067, 0.067, 0.067, head);
  }
  let mouth = ball(flat(0xffffff), 0, -0.091, 0.39, 0.073, 0.014, 0.014, head);
  let tag = panel(500, 110, x, 2.3, -1.1, 1.12);
  let targets = s.children.slice(start);
  targets.forEach((o) => o.traverse((child) => (child.userData.owner = i)));
  return { head, mouth, tag, targets };
});
let who = 2,
  active = -1,
  history = [],
  run = 0,
  controller,
  source,
  stream,
  rec,
  ctx,
  caption = "",
  atWindow = false;
const hud = panel(1440, 420, 0, 1.08, -1.63, 1.72, rig);
hud.visible = false;
hud.rotation.x = -0.26;
function draw() {
  $("#caption").textContent = caption;
  $("#mic").textContent = stream ? "Микрофон включён" : "Включить микрофон";
  $("#mic").classList.toggle("live", !!stream);
  bots.forEach(({ tag }, i) => {
    $("#p" + i).classList.toggle("on", i === who);
    $("#p" + i).textContent = data[i].name;
    $("#p" + i).style.color = colors[i];
    let g = tag.ctx;
    g.clearRect(0, 0, 500, 110);
    g.fillStyle = "#10242d";
    g.beginPath();
    g.roundRect(4, 4, 492, 102, 50);
    g.fill();
    g.strokeStyle = colors[i];
    g.lineWidth = 6;
    if (who === i) g.stroke();
    g.fillStyle = g.strokeStyle;
    g.font = "bold 49px Arial";
    g.textAlign = "center";
    g.fillText((active === i ? "▮▮▮  " : "") + data[i].name, 250, 72, 445);
    tag.material.map.needsUpdate = true;
  });
  let g = hud.ctx;
  g.fillStyle = "#10242d";
  g.fillRect(0, 0, 1440, 420);
  g.fillStyle = "white";
  g.font = "38px Arial";
  g.textAlign = "left";
  let line = "",
    y = 54;
  for (let w of (caption || "Укажите на участника и нажмите курок.").split(
    " ",
  )) {
    if (g.measureText(line + w).width > 1370) {
      g.fillText(line, 32, y);
      line = "";
      y += 47;
    }
    if (y < 300) line += w + " ";
  }
  g.fillText(line, 32, y);
  g.textAlign = "center";
  g.font = "bold 34px Arial";
  [
    "Поручения",
    "Итоги",
    "Отчёт",
    stream ? "Микр. вкл" : "Микр. выкл",
    "Стоп",
    atWindow ? "За стол" : "К окну",
  ].forEach((t, i) => {
    g.fillStyle = i === 3 && stream ? "#267f77" : "#314651";
    g.fillRect(i * 240 + 4, 310, 232, 102);
    g.fillStyle = "white";
    g.fillText(t, i * 240 + 120, 374);
  });
  hud.material.map.needsUpdate = true;
}
function show(t) {
  caption = t;
  draw();
}
function interrupt() {
  run++;
  controller?.abort();
  controller = new AbortController();
  if (source) {
    source.onended = null;
    source.stop();
    source = null;
  }
  if (active >= 0 && history.length && !greeting)
    history.at(-1).interrupted = true;
  greeting = false;
  active = -1;
  show("");
}
function audio() {
  ctx ??= new AudioContext();
  ctx.resume();
}
async function post(path, d) {
  let res = await fetch("/" + path, {
    method: "POST",
    body: d instanceof Int16Array ? d : JSON.stringify(d),
    signal: controller.signal,
  });
  if (!res.ok) throw Error(path);
  if (path === "voice") return res.arrayBuffer();
  const result = await res.json();
  return path === "listen" ? result.text : result;
}
function speakerLabel(i) {
  return share || i > 1 ? data[i].name : "Проект " + (i + 1);
}
async function speakTurn(token, i, text) {
  if (token !== run) return;
  who = i;
  history.push({ speaker: speakerLabel(i), text });
  history = history.slice(-16);
  show((share ? "" : "Демо · ") + data[i].name + " · " + text);
  const signal = controller.signal;
  const buffer = await ctx.decodeAudioData(await post("voice", { i, text }));
  if (token !== run) return;
  await new Promise((resolve) => {
    source = ctx.createBufferSource();
    source.buffer = buffer;
    source.connect(ctx.destination);
    active = i;
    signal.addEventListener("abort", resolve, { once: true });
    source.onended = () => {
      signal.removeEventListener("abort", resolve);
      if (run === token) {
        active = -1;
        source = null;
        draw();
      }
      resolve();
    };
    source.start();
    draw();
  });
}
async function ask(q) {
  if (!q.trim()) return;
  audio();
  interrupt();
  const token = run;
  show("Вы · " + q + "   /   GPT отвечает…");
  let answered = false;
  try {
    const result = await post("ask", { q, i: who, history, share });
    if (token !== run) return;
    if (result.notes) sync(result.notes);
    const i = result.speaker ?? who;
    answered = true;
    history.push({ user: q });
    if (result.handoff && i !== 2) {
      try {
        await speakTurn(
          token,
          2,
          "Передаю слово. " + data[i].name + ", прошу.",
        );
      } catch {
        if (token !== run) return;
      }
    }
    await speakTurn(token, i, result.text);
  } catch (e) {
    if (token === run)
      show(
        answered
          ? caption + " (без звука)"
          : "GPT недоступен. Проверьте вход в Codex и соединение.",
      );
  }
}
let greeting = false,
  opening = false;
function sync(n) {
  notes = n;
  data[3].name = n.name;
  draw();
}
function ledger() {
  show(
    notes.tasks
      .slice(-5)
      .map((t) => data[t.owner].name + " · " + t.task)
      .join(" / ") || "Поручений пока нет.",
  );
}
async function call(i) {
  audio();
  choose(i);
  const token = run,
    text = "Да, чем могу помочь?";
  greeting = true;
  if (!stream && !opening) {
    opening = true;
    toggle().finally(() => (opening = false));
  }
  show(data[i].name + " · " + text);
  try {
    let buffer = await ctx.decodeAudioData(await post("voice", { i, text }));
    if (token !== run) return;
    source = ctx.createBufferSource();
    source.buffer = buffer;
    source.connect(ctx.destination);
    active = i;
    source.onended = () => {
      if (run === token) {
        active = -1;
        source = null;
        greeting = false;
        show(
          data[i].name +
            (stream ? " · Слушаю" : " · Включите микрофон или напишите вопрос"),
        );
      }
    };
    source.start();
    draw();
  } catch {
    if (token === run) show("Голос недоступен");
  }
}
let capturing = false;
async function toggle() {
  if (stream) {
    stream.getTracks().forEach((t) => t.stop());
    stream = null;
    rec.close();
    capturing = false;
    show("Микрофон выключен");
    return;
  }
  audio();
  try {
    let st = await navigator.mediaDevices.getUserMedia({
      audio: {
        echoCancellation: true,
        noiseSuppression: true,
        autoGainControl: true,
      },
    });
    stream = st;
    rec = new AudioContext({ sampleRate: 16000 });
    await rec.audioWorklet.addModule("/mic.js");
    await rec.resume();
    let node = new AudioWorkletNode(rec, "microphone");
    rec.createMediaStreamSource(st).connect(node);
    node.connect(rec.destination);
    let frames = [],
      hot = 0,
      quiet = 0;
    node.port.onmessage = async ({ data: b }) => {
      if (stream !== st) return;
      let loud =
        Math.sqrt(b.reduce((a, v) => a + v * v, 0) / 512) / 32768 >
        (active >= 0 ? 0.048 : 0.021);
      frames.push(b);
      hot = loud ? hot + 1 : 0;
      quiet = loud ? 0 : quiet + 1;
      if (!capturing && hot >= 3) {
        interrupt();
        capturing = true;
        show("Слушаю…");
      }
      if (!capturing) {
        if (frames.length > 10) frames.shift();
        return;
      }
      if (quiet < 25 && frames.length < 900) return;
      let token = run,
        pcm = new Int16Array(frames.length * 512);
      frames.forEach((b, j) => pcm.set(b, j * 512));
      frames = [];
      capturing = false;
      hot = 0;
      show("Распознаю…");
      try {
        let q = await post("listen", pcm);
        if (token === run && stream === st)
          q ? ask(q) : show("Не расслышал. Повторите вопрос.");
      } catch {
        if (token === run) show("Ошибка распознавания");
      }
    };
    if (greeting) draw();
    else show("Микрофон включён. Говорите, когда удобно.");
  } catch {
    stream?.getTracks().forEach((t) => t.stop());
    stream = null;
    show("Нет доступа к микрофону. Разрешите его в браузере.");
  }
}
function move() {
  atWindow = !atWindow;
  rig.position.set(atWindow ? 2.55 : 0, 0, atWindow ? -2.1 : 3.5);
  cam.rotation.set(-0.12, 0, 0);
  $("#move").textContent = atWindow ? "За стол" : "К окну ↗";
  draw();
}
let actions = [
  () => choose(0),
  () => choose(1),
  () => ask("Дай короткий утренний отчёт по своему проекту с датами."),
  toggle,
  interrupt,
  move,
];
function choose(i) {
  interrupt();
  who = i;
  draw();
}
$("#p2").onclick = () => choose(2);
$("#p3").onclick = () => choose(3);
$("#ledger").onclick = () => {
  let b = $("#book div");
  b.replaceChildren();
  for (let t of notes.tasks) {
    let p = document.createElement("p");
    p.textContent = t.date + " · " + data[t.owner].name + " — " + t.task;
    b.append(p);
  }
  if (!notes.tasks.length) b.textContent = "Пока нет поручений";
  $("#book").showModal();
};
["p0", "p1", "report", "mic", "stop", "move"].forEach(
  (k, i) => ($("#" + k).onclick = actions[i]),
);
$("main form").onsubmit = (e) => {
  e.preventDefault();
  ask($("input").value);
  $("input").value = "";
};
$("input").onfocus = interrupt;
let share = false;
const dlg = $("#facts"),
  consent = $("#consent");
consent.oncancel = (e) => e.preventDefault();
async function enter(real) {
  share = real;
  interrupt();
  try {
    sync(await post("notes", { share }));
    consent.close();
    show("Дот · Кому дадим слово?");
  } catch {
    alert("Сервер недоступен");
  }
}
$("#real").onclick = () => enter(true);
$("#demo").onclick = () => {
  enter(false);
  $("header span").textContent = "Демо · Вымышленные факты";
  show("Демо · Вымышленные факты. Говорите или напишите вопрос.");
};
consent.showModal();
for (let d of data.slice(0, 2)) {
  const div = document.createElement("div"),
    title = document.createElement("h3"),
    link = document.createElement("a");
  title.textContent = d.name + " · " + d.date;
  div.append(title, d.facts.join(" "));
  if (/^https?:\/\//.test(d.url)) {
    link.rel = "noreferrer";
    link.target = "_blank";
    link.href = d.url;
    link.textContent = " " + d.link + " ↗";
    div.append(link);
  }
  dlg.append(div);
}
$("#sources").onclick = () => dlg.showModal();
$("#close").onclick = () => dlg.close();
const keys = new Set();
onkeydown = (e) => {
  if (e.target.tagName !== "INPUT") keys.add(e.code);
};
onkeyup = (e) => keys.delete(e.code);
onblur = () => keys.clear();
r.domElement.onpointermove = (e) => {
  if (e.buttons) {
    cam.rotation.y -= e.movementX * 0.005;
    cam.rotation.x = T.MathUtils.clamp(
      cam.rotation.x - e.movementY * 0.005,
      -1.25,
      1.25,
    );
  }
};
const ray = new T.Raycaster();
function hit() {
  if (consent.open) return;
  let h = ray
    .intersectObjects([hud, ...bots.flatMap((b) => b.targets)], true)
    .find((h) => h.object !== hud || (hud.visible && h.uv.y < 0.27));
  if (!h) return;
  if (h.object === hud) {
    if (h.uv.y < 0.27)
      [
        ledger,
        () => {
          choose(2);
          ask("Подведи итоги совещания, перечисли поручения по исполнителям.");
        },
        ...actions.slice(2),
      ][Math.floor(h.uv.x * 6)]?.();
    return;
  }
  call(h.object.userData.owner);
}
r.domElement.onclick = (e) => {
  ray.setFromCamera(
    {
      x: (e.clientX / innerWidth) * 2 - 1,
      y: 1 - (e.clientY / innerHeight) * 2,
    },
    cam,
  );
  hit();
};
for (let j of [0, 1]) {
  let hand = r.xr.getController(j);
  rig.add(hand);
  hand.add(
    new T.Line(
      new T.BufferGeometry().setFromPoints([
        new T.Vector3(),
        new T.Vector3(0, 0, -4),
      ]),
      new T.LineBasicMaterial({ color: 0xffd79b }),
    ),
  );
  hand.addEventListener("selectstart", () => {
    hand.getWorldPosition(ray.ray.origin);
    ray.ray.direction.set(0, 0, -1).transformDirection(hand.matrixWorld);
    hit();
  });
  hand.addEventListener("squeezestart", interrupt);
}
if (await navigator.xr?.isSessionSupported("immersive-vr").catch(() => false))
  $("#vr").disabled = false;
$("#vr").onclick = async () => {
  audio();
  try {
    let session = await navigator.xr.requestSession("immersive-vr", {
      requiredFeatures: ["local-floor"],
    });
    await r.xr.setSession(session);
    hud.visible = true;
    session.addEventListener("end", () => {
      hud.visible = false;
      cam.position.set(0, 1.56, 0);
      cam.rotation.set(-0.12, 0, 0);
      if (stream) toggle();
    });
  } catch {
    show("Не удалось войти в VR. Проверьте разрешение WebXR.");
  }
};
draw();
let last = 0;
r.setAnimationLoop((ms) => {
  let dt = Math.min(0.05, (ms - last) / 1000),
    t = ms / 1000;
  last = ms;
  let x = +keys.has("KeyD") - keys.has("KeyA"),
    z = +keys.has("KeyS") - keys.has("KeyW");
  for (let c of r.xr.getSession()?.inputSources || []) {
    let a = c.gamepad?.axes;
    if (a && Math.hypot(a[2], a[3]) > 0.17) {
      x += a[2];
      z += a[3];
    }
  }
  let eye = r.xr.isPresenting ? r.xr.getCamera() : cam,
    dir = new T.Vector3();
  eye.getWorldDirection(dir);
  let v = new T.Vector3(x, 0, z)
    .applyAxisAngle(new T.Vector3(0, 1, 0), Math.atan2(-dir.x, -dir.z))
    .multiplyScalar(dt * 1.5);
  let p = rig.position;
  if (hud.visible) {
    let dist = Math.min(1.63, Math.max(0.37, p.z + 3.86));
    hud.position.z = -dist;
    hud.scale.set(
      (1.72 * dist) / 1.63,
      (((1.72 * 420) / 1440) * dist) / 1.63,
      1,
    );
  }
  if (Math.abs(p.x + v.x) > 2.12 || Math.abs(p.z) > 1.65)
    p.x = T.MathUtils.clamp(p.x + v.x, -4.4, 4.4);
  if (Math.abs(p.x) > 2.12 || Math.abs(p.z + v.z) > 1.65)
    p.z = T.MathUtils.clamp(p.z + v.z, -3.55, 5.4);
  bots.forEach(({ head, mouth }, i) => {
    head.rotation.y = T.MathUtils.clamp(
      Math.atan2(p.x - head.position.x, p.z + 1.13),
      -1.2,
      1.2,
    );
    head.position.y = 1.62 + 0.016 * Math.sin(t * 2 + i);
    mouth.scale.y =
      active === i ? 0.018 + 0.038 * Math.abs(Math.sin(t * 16)) : 0.011;
  });
  r.render(s, cam);
});
