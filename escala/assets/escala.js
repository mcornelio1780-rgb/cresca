/* Escala by Cresca · utilidades compartidas */
window.ESCALA = (function () {
  const LOGO = '<svg viewBox="0 0 48 48" width="30" height="30" aria-hidden="true"><rect x="3" y="31" width="13" height="13" rx="3.5" fill="BLOCK"/><rect x="17.5" y="18" width="13" height="13" rx="3.5" fill="BLOCK"/><rect x="32" y="5" width="13" height="13" rx="3.5" fill="#C6F432"/></svg>';
  const logo = (block) => LOGO.replaceAll("BLOCK", block || "var(--block)");

  function theme() {
    let t = "dark";
    try { t = localStorage.getItem("cresca-theme") || t; } catch (e) {}
    document.documentElement.setAttribute("data-theme", t);
    const b = document.getElementById("themeBtn");
    if (b) b.addEventListener("click", () => {
      t = document.documentElement.getAttribute("data-theme") === "dark" ? "light" : "dark";
      document.documentElement.setAttribute("data-theme", t);
      try { localStorage.setItem("cresca-theme", t); } catch (e) {}
    });
  }

  // perfil del representante (se guarda en este navegador, por usuario del portal)
  function perfil(val) {
    const ses = empresa(); const key = "escala_perfil_" + (ses ? ses.usuario : "local");
    return store(key, val);
  }

  function header(title, base) {
    base = base == null ? "../" : base;
    const ses = empresa();
    const h = document.createElement("header");
    h.className = "topbar no-print";
    const back = ses ? '<a class="btn btn-lima backbtn" href="' + base + 'portal.html">← Volver al portal</a>'
                     : '<a class="btn btn-lima backbtn" href="' + base + 'index.html">← Volver a Escala</a>';
    const right = ses ? '<a class="btn" href="' + base + 'perfil.html">👤 Mi perfil</a>'
                      : '<a class="btn" href="' + base + 'portal.html">Soy parte del programa</a>';
    h.innerHTML = '<div class="wrap"><div style="display:flex;align-items:center;gap:14px;flex-wrap:wrap">' + back +
      '<a class="brand" href="' + base + (ses ? "portal.html" : "index.html") + '">' + logo() +
      '<span class="wordmark">cresca</span><span class="sub">Escala · ' + esc(title) + '</span></a></div>' +
      '<nav class="topnav">' + (ses ? '<span class="chip" title="Empresa">' + esc(ses.empresa) + '</span>' : '') + right +
      '<button class="theme" id="themeBtn" aria-label="Cambiar tema">◐</button></nav></div>';
    document.body.prepend(h);
    theme();
  }

  function reportHead(title, emp) {
    const ses = empresa(), pf = perfil() || {};
    const inp = document.getElementById("empresa");
    emp = emp || (inp && inp.value.trim()) || (ses && ses.empresa) || "";
    const resp = [pf.nombres, pf.apellidos].filter(Boolean).join(" ");
    const band = (emp || resp) ? '<div class="rorg"><span><b>Empresa:</b> ' + esc(emp || "—") + '</span>' + (resp ? '<span><b>Responsable:</b> ' + esc(resp) + (pf.cargo ? " · " + esc(pf.cargo) : "") + '</span>' : '') + '</div>' : '';
    return '<div class="rhead"><div class="rbrand">' + logo("#0B0F14") +
      '<div><div class="rtitle">Escala</div><div class="powered">powered by cresca</div></div></div>' +
      '<div style="text-align:right"><b>' + esc(title) + '</b><div class="small">' + new Date().toLocaleDateString("es-PE", { day: "2-digit", month: "long", year: "numeric" }) + '</div></div></div>' + band;
  }
  function reportFoot() {
    return '<div class="rfoot"><span>Escala · powered by Cresca (Limly LLC)</span><span>cresca-ventures.vercel.app/escala</span></div>';
  }

  function esc(s) {
    return String(s == null ? "" : s).replace(/[&<>"']/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
  }

  function toast(msg) {
    let t = document.getElementById("toast");
    if (!t) { t = document.createElement("div"); t.id = "toast"; t.className = "toast"; document.body.appendChild(t); }
    t.textContent = msg; t.classList.add("show");
    clearTimeout(t._h); t._h = setTimeout(() => t.classList.remove("show"), 2200);
  }

  // Descarga en PDF con html2pdf (cdnjs). Si no carga, abre el diálogo de impresión («Guardar como PDF»).
  function pdf(el, filename) {
    if (window.html2pdf) {
      toast("Generando PDF…");
      const y = window.scrollY; window.scrollTo(0, 0);
      return window.html2pdf().set({
        margin: [10, 10, 12, 10], filename: filename,
        image: { type: "jpeg", quality: 0.96 },
        html2canvas: { scale: 2, useCORS: true, backgroundColor: "#ffffff", scrollX: 0, scrollY: 0 },
        jsPDF: { unit: "mm", format: "a4", orientation: "portrait" },
        pagebreak: { mode: ["css", "legacy"], avoid: [".avoid"] }
      }).from(el).save().then(() => window.scrollTo(0, y), () => window.scrollTo(0, y));
    }
    window.print();
  }

  function slug(s) { return String(s || "empresa").toLowerCase().normalize("NFD").replace(/[̀-ͯ]/g, "").replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "") || "empresa"; }

  // empresa de la sesión del portal (si entró por el portal)
  function empresa() { try { return JSON.parse(sessionStorage.getItem("escala_session") || "null"); } catch (e) { return null; } }

  // guarda el avance de cada herramienta en este navegador, separado por usuario del portal
  function store(key, val) {
    const ses = empresa(); const k = (ses && ses.usuario && key.indexOf("escala_perfil_") !== 0) ? key + "@" + ses.usuario : key;
    try { if (val === undefined) { const v = localStorage.getItem(k); return JSON.parse(v != null ? v : (localStorage.getItem(key) || "null")); } localStorage.setItem(k, JSON.stringify(val)); } catch (e) { return null; }
  }

  function copy(text) {
    if (navigator.clipboard && navigator.clipboard.writeText) navigator.clipboard.writeText(text).then(() => toast("Copiado"), () => fallbackCopy(text));
    else fallbackCopy(text);
  }
  function fallbackCopy(text) {
    const ta = document.createElement("textarea"); ta.value = text; document.body.appendChild(ta); ta.select();
    try { document.execCommand("copy"); toast("Copiado"); } catch (e) {} ta.remove();
  }

  function download(name, text, type) {
    const a = document.createElement("a");
    a.href = URL.createObjectURL(new Blob([text], { type: type || "text/plain" }));
    a.download = name; document.body.appendChild(a); a.click(); a.remove();
  }

  return { logo, theme, header, perfil, reportHead, reportFoot, esc, toast, pdf, slug, empresa, store, copy, download };
})();
