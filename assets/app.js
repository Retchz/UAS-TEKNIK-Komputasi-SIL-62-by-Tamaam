{
const IN_FRAME = (() => { try { return window.self !== window.top; } catch (e) { return true; } })();
const M = window.MATERI || [], S = window.SOAL || {}, CH = window.CHEAT || [], K = window.KARTU || [], C = window.CASES || [];
const app = document.getElementById("app");
const esc = s => String(s).replace(/[&<>"']/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
const KEY = "tekkom-uas-v1";
let st = { paham: {}, hafal: {}, skor: {} };
try { st = Object.assign(st, JSON.parse(localStorage.getItem(KEY) || "{}")); } catch (e) {}
const save = () => { try { localStorage.setItem(KEY, JSON.stringify(st)); } catch (e) {} };
const toastEl = document.getElementById("toast");
const toast = t => { toastEl.textContent = t; toastEl.classList.add("on"); clearTimeout(toast.t); toast.t = setTimeout(() => toastEl.classList.remove("on"), 1600); };
const copy = t => { try { navigator.clipboard.writeText(t).then(() => toast("Kode disalin"), () => toast("Salin manual: pilih teks lalu Ctrl+C")); } catch (e) { toast("Salin manual: pilih teks lalu Ctrl+C"); } };
const ORDER = ["colab", "p1", "p2", "p3", "p4", "p5", "p6", "p7", "m02", "m03", "m04", "m07"];
const byId = id => M.find(m => m.id === id);
const caseDesc = {
  k0: "Template universal: isi nama file & kolom, lalu Run all — cocok untuk dataset baru apa pun",
  k1: "Statistik deskriptif, CV, outlier IQR, hari hujan, ekspor CSV (P4)",
  k2: "Datetime, resample, rolling, cumsum, function, lag, korelasi, 2 stasiun, groupby fase (P5 latihan)",
  k3: "Deret waktu dengan NaN: persen missing, percentile function, rolling 7/14/30, lag terbaik (P5 tugas)",
  k4: "Klimatologi: persentil, resample sum/mean, scatter-korelasi, windrose + sektor dominan, Bandung (P6)",
  k5: "Kualitas air hulu-tengah-hilir: groupby, boxplot per stasiun, suhu–DO, function per stasiun, P90 (P7 latihan)",
  k6a: "Mini-project lalu lintas: pola jam, weekday/weekend, hujan (P7 pilihan 1)",
  k6b: "Mini-project kualitas udara: pola diurnal, matriks korelasi, episode P90, cek PM2.5 ≤ PM10 (P7 pilihan 2)",
  k6c: "Mini-project energi bangunan: faktor terkait, profil beban, base load (P7 pilihan 3)",
  k6d: "Mini-project jembatan: efek event, efek suhu, P99 strain (P7 pilihan 4)",
  k7: "Numerik kuliah + kunci semua LATIHAN modul 02/03/04/07"
};
const hl = root => { if (window.hljs) root.querySelectorAll("pre code").forEach(el => { if (!el.dataset.h) { el.classList.add("language-python"); try { hljs.highlightElement(el); } catch (e) {} el.dataset.h = 1; } }); };
const inl = s => esc(s).replace(/`([^`]+)`/g, "<code>$1</code>").replace(/\*\*([^*]+)\*\*/g, "<b>$1</b>").replace(/(^|[\s(])\*([^*\s][^*]*)\*/g, "$1<i>$2</i>");
function md(src) {
  const out = []; let list = null, para = [];
  const flushP = () => { if (para.length) { out.push("<p>" + para.map(inl).join("<br>") + "</p>"); para = []; } };
  const flushL = () => { if (list) { out.push(`<${list.t}>` + list.items.map(x => "<li>" + inl(x) + "</li>").join("") + `</${list.t}>`); list = null; } };
  src.split("\n").forEach(line => {
    let m;
    if (!line.trim()) { flushP(); flushL(); return; }
    if ((m = line.match(/^(#{1,4})\s+(.*)/))) { flushP(); flushL(); const n = Math.min(m[1].length + 1, 4); out.push(`<h${n}>${inl(m[2])}</h${n}>`); return; }
    if (/^---\s*$/.test(line)) { flushP(); flushL(); out.push("<hr>"); return; }
    if ((m = line.match(/^>\s?(.*)/))) { flushP(); flushL(); out.push("<blockquote>" + inl(m[1]) + "</blockquote>"); return; }
    if ((m = line.match(/^\s*[-•]\s+(.*)/))) { flushP(); if (!list || list.t !== "ul") { flushL(); list = { t: "ul", items: [] }; } list.items.push(m[1]); return; }
    if ((m = line.match(/^\s*\d+\.\s+(.*)/))) { flushP(); if (!list || list.t !== "ol") { flushL(); list = { t: "ol", items: [] }; } list.items.push(m[1]); return; }
    flushL(); para.push(line);
  });
  flushP(); flushL(); return out.join("");
}

/* ---------- hydrograph hero ---------- */
const Q = [1830,1870,1990,1960,1910,1880,1850,1830,1780,1700,1700,1620,1550,1550,1220,1310,1120,1440,1840,1940,2010,2100,2330,2920,2790,2470,2270,2180,2170,2130,2170,2090,1950,1780,1700,1730,1820,1810,1670,1620,1710,1840,2220,2390,2630,3620,3320,2860,2720,2530,2090,1570,1720,1720,1680,1190,1260,1320,1330,1420,1530,1490,1430,1640,1610,1450,1380,1430,1420,1410,1400,1330,1310,1280,1320,1440,2000,3590,4840,6470,11000,12500,25200,28100,23300,18600,14900,11900,10000,8640,7690,6990,6590,6530,6620,7670,12300,17300,16800,14600,12500,11000,10700,10700,9940,9210,10000,10700,11200,10500,9750,9170,8680,8280,8080,7770,7340,7320,8130,8340,7590];
function drawHydro(svg) {
  const W = svg.clientWidth, H = svg.clientHeight; if (!W || !H) return;
  const L = 16, R = W < 560 ? 26 : 16, T = 34, B = 40, n = Q.length;
  const lo = Math.log(1000), hi = Math.log(30000);
  const x = i => L + i / (n - 1) * (W - L - R);
  const y = v => T + (1 - (Math.log(v) - lo) / (hi - lo)) * (H - T - B);
  let d = `M${x(0)},${H - B}`; Q.forEach((v, i) => d += `L${x(i).toFixed(1)},${y(v).toFixed(1)}`); d += `L${x(n - 1)},${H - B}Z`;
  let line = ""; Q.forEach((v, i) => line += (i ? "L" : "M") + x(i).toFixed(1) + "," + y(v).toFixed(1));
  const pts = ORDER.concat(["uas"]);
  const narrow = W < 560;
  let g = "";
  pts.forEach((id, k) => {
    const i = Math.round(4 + k / (pts.length - 1) * (n - 9)), cx = x(i), cy = y(Q[i]);
    const m = byId(id), done = id === "uas" ? false : !!st.paham[id];
    const lab = id === "uas" ? "UAS" : (narrow ? m.no.replace("K0", "C") : m.no);
    const up = k % 2 === 0, ly = up ? cy - 18 : cy + 26;
    const href = id === "uas" ? "#prediksi" : "#" + id;
    const title = id === "uas" ? "Prediksi UAS" : m.no + " · " + m.judul;
    g += `<a href="${href}" class="gauge" aria-label="${esc(title)}"><title>${esc(title)}</title>
      <line x1="${cx}" y1="${cy}" x2="${cx}" y2="${H - B}" stroke="#ffffff30" stroke-dasharray="3 4"/>
      <circle class="dot" cx="${cx}" cy="${cy}" r="${id === "uas" ? 10 : 8}" fill="${id === "uas" ? "#ff5d3a" : done ? "#7de3df" : "#07414c"}" stroke="${id === "uas" ? "#ffd2c6" : "#7de3df"}" stroke-width="3"/>
      <text x="${cx}" y="${ly}" text-anchor="middle" style="paint-order:stroke;stroke:#07414c;stroke-width:4px">${esc(lab)}</text></a>`;
  });
  svg.innerHTML = `<defs><linearGradient id="air" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#2fa9b3" stop-opacity=".95"/><stop offset="1" stop-color="#0a5c6b" stop-opacity=".25"/></linearGradient></defs>
    <path d="${d}" fill="url(#air)"/><path d="${line}" fill="none" stroke="#bff3ef" stroke-width="2"/>
    <line x1="${L}" x2="${W - R}" y1="${H - B}" y2="${H - B}" stroke="#ffffff55"/>
    <text x="${L}" y="${H - 14}" style="font-weight:600;font-size:13px;fill:#a9d6d3">${narrow ? "Debit Potomac Des–Mar (data P5)" : "Debit Potomac di Point of Rocks, Des 2025–Mar 2026, skala log (data praktikum P5) · tiap titik = satu pertemuan"}</text>
    <text x="${W - R}" y="${H - 14}" text-anchor="end" style="font-size:13px;fill:#a9d6d3">${narrow ? "" : "hulu → hilir"}</text>${g}`;
}
let hydroObs = null;

/* ---------- pages ---------- */
function progress() { const done = ORDER.filter(id => st.paham[id]).length; return [done, ORDER.length]; }
function home() {
  const [d, t] = progress();
  const card = id => { const m = byId(id); const done = st.paham[id]; const nS = (S[id] || []).length;
    return `<a class="kartu ${done ? "done" : ""}" href="#${id}"><span class="no">${esc(m.no)} · ${m.grup === "kuliah" ? "Kuliah" : "Praktikum"}</span><b>${esc(m.judul)}</b><span class="st">${done ? "✓ sudah paham" : "belum ditandai"} · ${nS} soal</span></a>`; };
  app.innerHTML = `
  <section class="hero"><div class="wrap">
    <h1>Belajar UAS Teknik Komputasi dari nol</h1>
    <p class="lead">Ikuti sungai dari hulu ke hilir: tiap titik adalah satu pertemuan. Klik titik untuk membaca materinya dengan bahasa paling sederhana, lalu kerjakan soalnya. Titik menyala kalau kamu tandai “sudah paham”.</p>
    <div class="fig"><svg id="hydro" role="img" aria-label="Hidrograf debit sebagai peta belajar"></svg></div>
    <div class="heroBar">
      <div class="prog">Progres <span class="bar"><i style="width:${d / t * 100}%"></i></span> ${d}/${t}</div>
      <a class="btn pri" href="#${ORDER.find(id => !st.paham[id]) || "prediksi"}">Lanjut belajar</a>
      <a class="btn" href="#kode">Kode UAS siap pakai</a>
      <a class="btn" href="#prediksi">Prediksi soal</a>
    </div>
  </div></section>
  <section class="wrap band">
    <h2>Praktikum (fokus utama UAS praktik)</h2>
    <div class="grid">${["p1", "p2", "p3", "p4", "p5", "p6", "p7"].map(card).join("")}</div>
    <h2 style="margin-top:32px">Kuliah pasca-UTS</h2>
    <div class="grid">${["colab", "m02", "m03", "m04", "m07"].map(card).join("")}</div>
    <p class="note" style="margin-top:16px">${esc(window.CATATAN_SUMBER || "")}</p>
  </section>
  <section class="wrap band dua">
    <div><h2>Cara pakai situs ini dalam 4 langkah</h2>
      <ol class="cek">
        <li><b>Materi</b>: baca kotak “bahasa bayi” dulu, lalu konsep, lalu kode wajib + artinya.</li>
        <li><b>Latihan soal</b>: kerjakan kuis tiap pertemuan; skor tersimpan.</li>
        <li><b>Hafalan kode</b>: putar kartu sampai semua ditandai hafal.</li>
        <li><b>Kode UAS</b>: buka notebook studi kasus yang paling mirip soal, salin sel demi sel, ganti nama file/kolom.</li>
      </ol></div>
    <div><h2>Rumus anti-panik saat UAS</h2>
      <pre><code>1. import → baca → shape/info/isna/describe
2. ubah tanggal → set_index (kalau ada waktu)
3. statistik → persentil → CV → IQR
4. resample / rolling / shift  ATAU  groupby
5. corr + scatter (korelasi ≠ sebab-akibat)
6. function dipakai ≥ 2 kali
7. grafik: judul + label + satuan + legenda
8. tulis: temuan → angka → arti → keterbatasan</code></pre></div>
  </section>`;
  const svg = document.getElementById("hydro");
  if (hydroObs) hydroObs.disconnect();
  hydroObs = new ResizeObserver(() => drawHydro(svg)); hydroObs.observe(svg);
  hl(app);
}

function materiList() {
  app.innerHTML = `<section class="pageHead"><div class="wrap"><h1>Semua materi</h1><p>Urutan disarankan: Pengantar Colab → P1 sampai P7 → kuliah M02, M03, M04, M07.</p></div></section>
  <section class="wrap band"><div class="grid">${ORDER.map(id => { const m = byId(id); return `<a class="kartu ${st.paham[id] ? "done" : ""}" href="#${id}"><span class="no">${esc(m.no)}</span><b>${esc(m.judul)}</b><span class="st">${esc(m.sumber)}</span></a>`; }).join("")}</div></section>`;
}

function soalHTML(id) {
  return (S[id] || []).map((s, i) => {
    const nomor = `<div class="q">${i + 1}. ${s.q}</div>`;
    if (s.tipe === "pg") return `<div class="soal" data-s="${id}" data-i="${i}">${nomor}<div class="opsi">${s.opsi.map((o, j) => `<button type="button" data-j="${j}">${String.fromCharCode(65 + j)}. ${o}</button>`).join("")}</div><div class="bahas" hidden></div></div>`;
    return `<div class="soal">${nomor}<details><summary>Lihat jawaban</summary>${s.jawab}</details></div>`;
  }).join("");
}
function skorText(id) { const sk = st.skor[id]; const n = (S[id] || []).filter(s => s.tipe === "pg").length; return sk ? `Skor pilihan ganda: ${Object.values(sk).filter(Boolean).length}/${n}` : `${n} soal pilihan ganda + esai`; }
function bindSoal(root) {
  root.querySelectorAll(".soal[data-s]").forEach(box => {
    const id = box.dataset.s, i = +box.dataset.i, s = S[id][i];
    box.querySelectorAll("button").forEach(b => b.addEventListener("click", () => {
      const j = +b.dataset.j, ok = j === s.jawab;
      box.querySelectorAll("button").forEach(x => x.classList.remove("benar", "salah"));
      b.classList.add(ok ? "benar" : "salah");
      if (!ok) box.querySelector(`button[data-j="${s.jawab}"]`).classList.add("benar");
      const bh = box.querySelector(".bahas"); bh.hidden = false; bh.innerHTML = (ok ? "✓ Benar. " : "✗ Belum tepat. ") + s.bahas;
      st.skor[id] = st.skor[id] || {}; if (!(i in st.skor[id])) { st.skor[id][i] = ok; save(); }
      const sk = document.querySelector(`[data-skor="${id}"]`); if (sk) sk.textContent = skorText(id);
    }));
  });
}

function materiPage(m) {
  const idx = ORDER.indexOf(m.id), prev = ORDER[idx - 1], next = ORDER[idx + 1];
  app.innerHTML = `
  <section class="pageHead"><div class="wrap">
    <p class="meta">${esc(m.no)} · ${m.grup === "kuliah" ? "Kuliah" : "Praktikum"} · ${esc(m.sumber)}</p>
    <h1>${esc(m.judul)}</h1>
    <div class="bayi"><b>Bahasa bayi:</b> ${m.bayi}</div>
    <div class="row" style="justify-content:flex-start;margin-top:14px">
      <button class="btn ${st.paham[m.id] ? "" : "pri"}" id="paham" type="button">${st.paham[m.id] ? "✓ Sudah paham (klik untuk batal)" : "Tandai sudah paham"}</button>
      <a class="btn" href="#${m.id}-soal" id="keSoal">Langsung ke soal</a>
    </div>
  </div></section>
  <div class="wrap">
    <div class="sec"><h2>Target belajar</h2><ul class="tujuan">${m.tujuan.map(t => `<li>${esc(t)}</li>`).join("")}</ul></div>
    <div class="sec"><h2>Konsep penting</h2><div class="konsep">${m.konsep.map(k => `<div><h4>${esc(k.h)}</h4><p>${k.p}</p></div>`).join("")}</div></div>
    <div class="sec"><h2>Kode wajib + artinya</h2><p class="kecil">Klik kode untuk menyalin.</p><div class="kode">${m.kode.map(k => `<div class="kodeRow"><pre data-copy><code>${esc(k.c)}</code></pre><div class="arti">${k.k}</div></div>`).join("")}</div></div>
    <div class="sec"><h2>Cara membaca output (angka asli)</h2><ul class="cek">${m.output.map(o => `<li>${o}</li>`).join("")}</ul></div>
    <div class="sec"><h2>Jebakan yang sering bikin salah</h2><ul class="cek jebak">${m.jebakan.map(o => `<li>${o}</li>`).join("")}</ul></div>
    ${m.refleksi.length ? `<div class="sec"><h2>Pertanyaan refleksi modul + jawaban</h2>${m.refleksi.map(r => `<details><summary>${r.q}</summary>${r.a}</details>`).join("")}</div>` : ""}
    <div class="sec" id="${m.id}-soal"><h2>Latihan soal <span class="skor" data-skor="${m.id}">${skorText(m.id)}</span></h2>${soalHTML(m.id)}</div>
    <div class="row" style="justify-content:space-between;margin:28px 0 40px">
      ${prev ? `<a class="btn" href="#${prev}">← ${esc(byId(prev).no)} ${esc(byId(prev).judul)}</a>` : "<span></span>"}
      ${next ? `<a class="btn pri" href="#${next}">${esc(byId(next).no)} ${esc(byId(next).judul)} →</a>` : `<a class="btn pri" href="#prediksi">Prediksi UAS →</a>`}
    </div>
  </div>`;
  document.getElementById("paham").addEventListener("click", () => { st.paham[m.id] = !st.paham[m.id]; save(); materiPage(m); toast(st.paham[m.id] ? "Ditandai sudah paham" : "Tanda dibatalkan"); });
  document.getElementById("keSoal").addEventListener("click", e => { e.preventDefault(); document.getElementById(m.id + "-soal").scrollIntoView({ behavior: "smooth" }); });
  bindSoal(app); hl(app);
}

function cheatPage() {
  app.innerHTML = `<section class="pageHead"><div class="wrap"><h1>Cheatsheet kode</h1><p>Klik baris mana pun untuk menyalin kodenya. Ketik di kotak bawah untuk menyaring.</p>
    <input id="fc" type="search" placeholder="Saring: rolling, groupby, savefig…" style="font:inherit;font-size:16px;padding:10px 14px;border-radius:10px;border:1px solid var(--line);width:min(420px,100%);background:var(--card);color:var(--ink)"></div></section>
  <section class="wrap band"><div class="cheat">${CH.map(sec => `<section><h3>${esc(sec.judul)}</h3><table>${sec.baris.map(r => `<tr data-c="${esc(r[0])}"><td><code>${esc(r[0])}</code></td><td>${esc(r[1])}</td></tr>`).join("")}</table></section>`).join("")}</div></section>`;
  app.querySelectorAll("tr[data-c]").forEach(tr => tr.addEventListener("click", () => copy(tr.dataset.c)));
  document.getElementById("fc").addEventListener("input", e => { const v = e.target.value.toLowerCase();
    app.querySelectorAll(".cheat section").forEach(sec => { let any = 0; sec.querySelectorAll("tr").forEach(tr => { const ok = tr.textContent.toLowerCase().includes(v); tr.hidden = !ok; any += ok; }); sec.hidden = !any; }); });
}

let deck = { topik: "Semua", i: 0, flip: false, order: null, mode: "kartu" };
function hafalPage() {
  const topik = ["Semua"].concat([...new Set(K.map(k => k[0]))]);
  if (!deck.order) deck.order = K.map((_, i) => i);
  const list = deck.order.filter(i => deck.topik === "Semua" || K[i][0] === deck.topik);
  if (deck.i >= list.length) deck.i = 0;
  const nH = K.filter((_, i) => st.hafal[i]).length;
  const cur = list[deck.i], k = K[cur];
  let body;
  if (deck.mode === "kartu") {
    body = `<button class="flash ${st.hafal[cur] ? "hafal" : ""}" id="flash" type="button" aria-label="Balik kartu">
      <span class="tp">${esc(k[0])} · kartu ${deck.i + 1}/${list.length} · ${deck.flip ? "artinya" : "kodenya (klik untuk lihat arti)"}</span>
      ${deck.flip ? `<span class="back">${esc(k[2])}</span><pre><code>${esc(k[1])}</code></pre>` : `<pre><code>${esc(k[1])}</code></pre>`}
    </button>
    <div class="row"><button class="btn" id="prev" type="button">← Sebelumnya</button><button class="btn ${st.hafal[cur] ? "" : "pri"}" id="hf" type="button">${st.hafal[cur] ? "✓ Hafal" : "Tandai hafal"}</button><button class="btn" id="next" type="button">Berikutnya →</button></div>`;
  } else {
    const pool = K.map((_, i) => i).filter(i => i !== cur);
    const pick = []; while (pick.length < 3) { const r = pool[Math.floor(Math.random() * pool.length)]; if (!pick.includes(r) && K[r][2] !== k[2]) pick.push(r); }
    const opts = pick.concat([cur]).sort(() => Math.random() - .5);
    body = `<div class="soal" style="width:min(680px,100%)"><div class="q">Kode ini untuk apa? <span class="kecil">(${deck.i + 1}/${list.length})</span></div><pre><code>${esc(k[1])}</code></pre>
      <div class="opsi" style="margin-top:10px">${opts.map(o => `<button type="button" data-o="${o}">${esc(K[o][2])}</button>`).join("")}</div></div>
      <div class="row"><button class="btn pri" id="next" type="button">Soal berikutnya →</button></div>`;
  }
  app.innerHTML = `<section class="pageHead"><div class="wrap"><h1>Hafalan kode</h1><p>${nH} dari ${K.length} kartu sudah hafal. Tombol panah kiri/kanan di keyboard juga bisa dipakai.</p>
    <div class="row" style="justify-content:flex-start">
      <select id="tp" aria-label="Topik">${topik.map(t => `<option ${t === deck.topik ? "selected" : ""}>${esc(t)}</option>`).join("")}</select>
      <button class="btn ${deck.mode === "kartu" ? "pri" : ""}" id="mk" type="button">Mode kartu</button>
      <button class="btn ${deck.mode === "kuis" ? "pri" : ""}" id="mq" type="button">Mode kuis</button>
      <button class="btn" id="acak" type="button">Acak urutan</button>
    </div></div></section>
  <section class="wrap band deck">${body}</section>
  <section class="wrap band"><details><summary>Daftar semua ${K.length} kartu (untuk dibaca cepat / dicetak)</summary>
    <div class="cheat" style="margin-top:12px">${[...new Set(K.map(k => k[0]))].map(tp => `<section><h3>${esc(tp)}</h3><table>${K.map((k, i) => [k, i]).filter(([k]) => k[0] === tp).map(([k, i]) => `<tr data-c="${esc(k[1])}"><td><code>${esc(k[1])}</code></td><td>${st.hafal[i] ? "✓ " : ""}${esc(k[2])}</td></tr>`).join("")}</table></section>`).join("")}</div></details></section>`;
  app.querySelectorAll("tr[data-c]").forEach(tr => tr.addEventListener("click", () => copy(tr.dataset.c)));
  const go = d => { deck.i = (deck.i + d + list.length) % list.length; deck.flip = false; hafalPage(); };
  document.getElementById("tp").addEventListener("change", e => { deck.topik = e.target.value; deck.i = 0; deck.flip = false; hafalPage(); });
  document.getElementById("mk").addEventListener("click", () => { deck.mode = "kartu"; hafalPage(); });
  document.getElementById("mq").addEventListener("click", () => { deck.mode = "kuis"; hafalPage(); });
  document.getElementById("acak").addEventListener("click", () => { deck.order = deck.order.slice().sort(() => Math.random() - .5); deck.i = 0; hafalPage(); toast("Urutan diacak"); });
  document.getElementById("next").addEventListener("click", () => go(1));
  if (deck.mode === "kartu") {
    document.getElementById("prev").addEventListener("click", () => go(-1));
    document.getElementById("flash").addEventListener("click", () => { deck.flip = !deck.flip; hafalPage(); document.getElementById("flash").focus(); });
    document.getElementById("hf").addEventListener("click", () => { st.hafal[cur] = !st.hafal[cur]; save(); hafalPage(); });
  } else {
    app.querySelectorAll("[data-o]").forEach(b => b.addEventListener("click", () => {
      const ok = +b.dataset.o === cur; b.classList.add(ok ? "benar" : "salah");
      if (!ok) app.querySelector(`[data-o="${cur}"]`).classList.add("benar");
      if (ok) { st.hafal[cur] = true; save(); }
    }));
  }
  hafalPage.go = go; hl(app);
}

function latihanPage() {
  const total = ORDER.reduce((a, id) => a + (S[id] || []).length, 0);
  app.innerHTML = `<section class="pageHead"><div class="wrap"><h1>Latihan soal semua pertemuan</h1><p>${total} soal. Pilihan ganda langsung dinilai; esai bisa dibuka jawabannya. Skor pertama yang tercatat.</p>
    <div class="toc">${ORDER.map(id => `<a class="btn kecil" href="#latihan-${id}">${esc(byId(id).no)}</a>`).join("")}<button class="btn kecil" id="reset" type="button">Reset skor</button></div></div></section>
  <section class="wrap band">${ORDER.map(id => `<div class="sec" id="latihan-${id}"><h2>${esc(byId(id).no)} · ${esc(byId(id).judul)} <span class="skor" data-skor="${id}">${skorText(id)}</span></h2>${soalHTML(id)}</div>`).join("")}
    <div class="sec"><h2>Bonus: latihan membaca output</h2><div class="baca">${(window.BACA_OUTPUT || []).map(b => `<div class="soal"><pre><code>${esc(b.out)}</code></pre><div class="q" style="margin-top:10px">${esc(b.q)}</div><details><summary>Jawaban</summary>${esc(b.a)}</details></div>`).join("")}</div></div></section>`;
  document.getElementById("reset").addEventListener("click", () => { st.skor = {}; save(); latihanPage(); toast("Skor direset"); });
  bindSoal(app); hl(app);
}

function prediksiPage() {
  app.innerHTML = `<section class="pageHead"><div class="wrap"><h1>Prediksi skema soal UAS</h1><p>Dipisahkan antara fakta dari modul, dugaan, dan simulasi soal lengkap dengan kunci dari output asli.</p></div></section>
  <section class="wrap">${window.PREDIKSI_HTML || ""}
  <section class="blok"><h2>9. Latihan membaca output (soal pemahaman)</h2><div class="baca">${(window.BACA_OUTPUT || []).map(b => `<div class="soal"><pre><code>${esc(b.out)}</code></pre><div class="q" style="margin-top:10px">${esc(b.q)}</div><details><summary>Jawaban</summary>${esc(b.a)}</details></div>`).join("")}</div></section>
  <div class="row" style="margin:20px 0 48px;justify-content:flex-start"><a class="btn pri" href="#kode">Buka kode UAS siap pakai →</a></div></section>`;
}

function kodeList() {
  app.innerHTML = `<section class="pageHead"><div class="wrap"><h1>Kode UAS siap pakai (cell 1 sampai akhir)</h1>
    <p>11 notebook (1 template universal + 10 studi kasus) yang sudah dijalankan pada dataset praktikum. Setiap baris kode diberi komentar arti, dan setiap bagian punya “cara membaca output”. Pilih yang paling mirip soal, lalu ganti nama file/kolom.</p></div></section>
  <section class="wrap band"><div class="grid">${C.map(c => `<a class="kartu" href="#kode-${c.id}"><span class="no">${esc(c.id.toUpperCase())}</span><b>${esc(c.title.replace(/^K\w+\s—\s/, ""))}</b><span class="st">${esc(caseDesc[c.id] || "")}</span></a>`).join("")}</div>
  <div class="sec"><h2>Mana yang dipakai?</h2><ul class="cek">
    <li><b>Dataset baru yang belum pernah dilihat</b> → mulai dari K0 (template universal), lalu tambah sel dari K1–K7.</li>
    <li>Soal minta <b>mean/median/std/kuartil/IQR/histogram/to_csv</b> → K1.</li>
    <li>Ada <b>tanggal harian + resample/rolling/lag</b> → K2; kalau ada <b>NaN</b> → K3.</li>
    <li>Ada <b>suhu, hujan, angin, arah angin</b> → K4.</li>
    <li>Ada <b>kelompok/stasiun/lokasi</b> → K5.</li>
    <li>Data <b>per jam/per 10 menit + weekday/weekend/event</b> → K6a–K6d.</li>
    <li>Soal <b>akar persamaan, implisit, ODE, Ax=b</b> → K7.</li></ul></div></section>`;
}

function kodePage(c) {
  const allCode = c.cells.filter(x => x.t === "code").map(x => x.s).join("\n\n");
  app.innerHTML = `<section class="pageHead"><div class="wrap"><p class="meta">Notebook ${esc(c.file)}</p><h1>${esc(c.title)}</h1>
    <div class="row" style="justify-content:flex-start"><button class="btn pri" id="cpAll" type="button">Salin semua kode</button>${IN_FRAME ? "" : `<a class="btn" href="notebooks/${esc(c.file)}" download>Unduh .ipynb</a>`}<a class="btn" href="#kode">← Daftar kode</a></div>
    <p class="kecil">${IN_FRAME ? "Di tampilan ini unduhan diblokir. Pakai tombol Salin semua kode, atau ambil file .ipynb dari folder notebooks/ (GitHub Pages / file proyek)." : "Unduhan .ipynb berfungsi saat situs dibuka dari GitHub Pages."} Di Colab: File → Upload notebook, lalu unggah CSV-nya (semua CSV ada di folder <code>data/</code> repo ini).</p></div></section>
  <section class="wrap band"><div class="nb">${c.cells.map((x, i) => x.t === "md" ? `<div class="cell md">${md(x.s)}</div>` :
    `<div class="cell c"><div class="bar"><span>Sel kode ${i}</span><button class="btn kecil" type="button" data-cp="${i}">Salin</button></div><pre><code>${esc(x.s)}</code></pre>${x.out ? `<pre class="out"><code class="nohl">${esc(x.out)}</code></pre>` : ""}${x.img.map(s => `<img loading="lazy" src="${esc(s)}" alt="Grafik output sel ${i}">`).join("")}</div>`).join("")}</div>
  <div class="row" style="margin:24px 0 40px;justify-content:flex-start"><a class="btn pri" href="#kode">← Kembali ke daftar</a></div></section>`;
  document.getElementById("cpAll").addEventListener("click", () => copy(allCode));
  app.querySelectorAll("[data-cp]").forEach(b => b.addEventListener("click", () => copy(c.cells[+b.dataset.cp].s)));
  if (window.hljs) app.querySelectorAll("pre:not(.out) code").forEach(el => { el.classList.add("language-python"); try { hljs.highlightElement(el); } catch (e) {} });
}

/* ---------- router ---------- */
function route() {
  const h = (location.hash || "#beranda").slice(1);
  if (hydroObs && h !== "beranda") { hydroObs.disconnect(); hydroObs = null; }
  document.querySelectorAll("#nav a").forEach(a => { const t = a.getAttribute("href").slice(1);
    a.classList.toggle("on", t === h || (t === "materi" && byId(h.replace(/-soal$/, ""))) || (t === "kode" && h.startsWith("kode-")) || (t === "latihan" && h.startsWith("latihan-"))); });
  const m = byId(h.replace(/-soal$/, ""));
  if (h === "beranda" || h === "") home();
  else if (h === "materi") materiList();
  else if (m) { materiPage(m); if (h.endsWith("-soal")) setTimeout(() => document.getElementById(h)?.scrollIntoView(), 50); }
  else if (h === "cheatsheet") cheatPage();
  else if (h === "hafalan") hafalPage();
  else if (h === "latihan" || h.startsWith("latihan-")) { latihanPage(); if (h !== "latihan") setTimeout(() => document.getElementById(h)?.scrollIntoView(), 50); }
  else if (h === "prediksi") prediksiPage();
  else if (h === "kode") kodeList();
  else if (h.startsWith("kode-") && C.find(c => c.id === h.slice(5))) kodePage(C.find(c => c.id === h.slice(5)));
  else home();
  if (!h.startsWith("latihan-") && !h.endsWith("-soal")) window.scrollTo(0, 0);
  app.querySelectorAll("pre[data-copy]").forEach(p => { p.style.cursor = "copy"; p.title = "Klik untuk menyalin"; p.addEventListener("click", () => copy(p.textContent)); });
}
window.addEventListener("hashchange", route);
document.addEventListener("keydown", e => { if (location.hash === "#hafalan" && hafalPage.go && !/INPUT|SELECT|TEXTAREA/.test(document.activeElement.tagName)) { if (e.key === "ArrowRight") hafalPage.go(1); if (e.key === "ArrowLeft") hafalPage.go(-1); } });

/* ---------- search ---------- */
const strip = s => String(s).replace(/<[^>]+>/g, " ");
const IDX = [];
M.forEach(m => { IDX.push({ t: m.no + " · " + m.judul, s: "Materi", h: "#" + m.id, x: strip([m.judul, m.bayi, m.konsep.map(k => k.h + " " + k.p).join(" "), m.kode.map(k => k.c + " " + k.k).join(" ")].join(" ")) }); });
CH.forEach(sec => sec.baris.forEach(r => IDX.push({ t: r[0].split("\n")[0], s: "Cheatsheet · " + sec.judul + " — " + r[1], h: "#cheatsheet", x: r[0] + " " + r[1] })));
C.forEach(c => IDX.push({ t: c.title, s: "Kode UAS · " + (caseDesc[c.id] || ""), h: "#kode-" + c.id, x: c.title + " " + (caseDesc[c.id] || "") + " " + c.cells.map(x => x.s).join(" ") }));
const qi = document.getElementById("q"), hb = document.getElementById("hasil");
qi.addEventListener("input", () => {
  const v = qi.value.trim().toLowerCase(); if (v.length < 2) { hb.classList.remove("buka"); return; }
  const r = IDX.filter(o => o.x.toLowerCase().includes(v)).slice(0, 12);
  hb.innerHTML = r.length ? r.map(o => `<a href="${o.h}">${esc(o.t)}<small>${esc(o.s)}</small></a>`).join("") : `<a href="#cheatsheet">Tidak ketemu<small>Coba kata lain atau buka cheatsheet</small></a>`;
  hb.classList.add("buka");
});
hb.addEventListener("click", () => { hb.classList.remove("buka"); qi.value = ""; });
document.addEventListener("click", e => { if (!e.target.closest(".cari")) hb.classList.remove("buka"); });

route();
}
