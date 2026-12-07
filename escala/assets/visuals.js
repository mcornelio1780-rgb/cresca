/* Escala · gráficos de la landing (ruta, diagramas y comparaciones) en ES, EN, PT y FR */
window.ESCALA_VIS = (function () {
  const T = {
    es: { today:"HOY", sys:"CON ESCALA", owner:"Dueño", strat:"Estrategia", nodes:["Ventas","Precios","Equipo","Pagos","Clientes","Compras"], nodes2:["Ventas","Equipo","Clientes","Operación"],
      hubCap:"Cuando todo pasa por ti, tú eres el techo del negocio. Escala reparte el trabajo en un sistema y te deja la estrategia.",
      route:"Tu ruta de 8 semanas", finish:"Demo Day", finishSub:"13 mar · Lima", w78:"Semanas 7–8 · Plan 2027 y 90 días",
      days:["Lun","Mar","Mié","Jue","Vie"], dayT:[["Aplicas","~45 min en tu empresa"],["Taller","2 h · en vivo"],["Aplicas","~45 min en tu empresa"],["Clínica","90 min · grupos de 10"],["Consultas","1 h abierta"]], weekT:"Una semana en Escala", hours:"≈ 5 h por semana", prac:"de práctica",
      radarT:"Así se ve tu Diagnóstico Escala", radarS:"Ejemplo: 44/100 · En construcción. Cuellos de botella: Liderazgo, Captación y Evidencia.",
      baT:["Hoy","Al terminar Escala"], ba:[["Ventas que dependen del mes","Embudo con metas semanales"],["Todo pasa por ti","Roles y decisiones repartidas"],["Reuniones sin acuerdos","Reunión de 30 min con responsables"],["Sin plan escrito","Plan 2027 y plan de 90 días"],["IA sin impacto","3 tareas automatizadas"]] },
    en: { today:"TODAY", sys:"WITH ESCALA", owner:"Owner", strat:"Strategy", nodes:["Sales","Pricing","Team","Payments","Clients","Purchasing"], nodes2:["Sales","Team","Clients","Operations"],
      hubCap:"When everything goes through you, you are the ceiling. Escala spreads the work into a system and leaves you the strategy.",
      route:"Your 8-week route", finish:"Demo Day", finishSub:"Mar 13 · Lima", w78:"Weeks 7–8 · 2027 Plan and 90 days",
      days:["Mon","Tue","Wed","Thu","Fri"], dayT:[["Apply","~45 min on your company"],["Workshop","2 h · live"],["Apply","~45 min on your company"],["Clinic","90 min · groups of 10"],["Office hours","1 h open"]], weekT:"A week in Escala", hours:"≈ 5 h per week", prac:"hands-on",
      radarT:"What your Escala Diagnostic looks like", radarS:"Example: 44/100 · Under construction. Bottlenecks: Leadership, Acquisition and Evidence.",
      baT:["Today","After Escala"], ba:[["Sales depend on the month","Funnel with weekly targets"],["Everything goes through you","Roles and decisions shared"],["Meetings without agreements","30-min meeting with owners"],["No written plan","2027 Plan and 90-day plan"],["AI with no impact","3 automated tasks"]] },
    pt: { today:"HOJE", sys:"COM ESCALA", owner:"Dono", strat:"Estratégia", nodes:["Vendas","Preços","Equipe","Pagamentos","Clientes","Compras"], nodes2:["Vendas","Equipe","Clientes","Operação"],
      hubCap:"Quando tudo passa por você, você é o teto do negócio. O Escala distribui o trabalho em um sistema e deixa a estratégia com você.",
      route:"Sua rota de 8 semanas", finish:"Demo Day", finishSub:"13 mar · Lima", w78:"Semanas 7–8 · Plano 2027 e 90 dias",
      days:["Seg","Ter","Qua","Qui","Sex"], dayT:[["Aplica","~45 min na sua empresa"],["Oficina","2 h · ao vivo"],["Aplica","~45 min na sua empresa"],["Clínica","90 min · grupos de 10"],["Plantão","1 h aberta"]], weekT:"Uma semana no Escala", hours:"≈ 5 h por semana", prac:"de prática",
      radarT:"Assim é o seu Diagnóstico Escala", radarS:"Exemplo: 44/100 · Em construção. Gargalos: Liderança, Captação e Evidência.",
      baT:["Hoje","Ao terminar o Escala"], ba:[["Vendas dependem do mês","Funil com metas semanais"],["Tudo passa por você","Papéis e decisões distribuídos"],["Reuniões sem acordos","Reunião de 30 min com responsáveis"],["Sem plano escrito","Plano 2027 e plano de 90 dias"],["IA sem impacto","3 tarefas automatizadas"]] },
    fr: { today:"AUJOURD’HUI", sys:"AVEC ESCALA", owner:"Dirigeant", strat:"Stratégie", nodes:["Ventes","Prix","Équipe","Paiements","Clients","Achats"], nodes2:["Ventes","Équipe","Clients","Opérations"],
      hubCap:"Quand tout passe par vous, vous êtes le plafond. Escala répartit le travail dans un système et vous laisse la stratégie.",
      route:"Votre parcours de 8 semaines", finish:"Demo Day", finishSub:"13 mars · Lima", w78:"Semaines 7–8 · Plan 2027 et 90 jours",
      days:["Lun","Mar","Mer","Jeu","Ven"], dayT:[["Application","~45 min sur votre entreprise"],["Atelier","2 h · en direct"],["Application","~45 min sur votre entreprise"],["Clinique","90 min · groupes de 10"],["Permanence","1 h ouverte"]], weekT:"Une semaine dans Escala", hours:"≈ 5 h par semaine", prac:"de pratique",
      radarT:"Votre Diagnostic Escala ressemble à ceci", radarS:"Exemple : 44/100 · En construction. Goulots : Leadership, Acquisition et Preuves.",
      baT:["Aujourd’hui","Après Escala"], ba:[["Ventes qui dépendent du mois","Entonnoir avec objectifs hebdomadaires"],["Tout passe par vous","Rôles et décisions répartis"],["Réunions sans accords","Réunion de 30 min avec responsables"],["Pas de plan écrit","Plan 2027 et plan à 90 jours"],["IA sans impact","3 tâches automatisées"]] }
  };
  const F = 'font-family="Manrope, Arial, sans-serif"', M = 'font-family="JetBrains Mono, monospace"';

  function hub(L) {
    const t = T[L], n = t.nodes, n2 = t.nodes2;
    const c = (x, y, r, txt, fill, col, fs) => '<circle cx="'+x+'" cy="'+y+'" r="'+r+'" fill="'+fill+'"/><text x="'+x+'" y="'+(y+6)+'" text-anchor="middle" '+F+' font-size="'+(fs||17)+'" font-weight="800" fill="'+col+'">'+txt+'</text>';
    let s = '<svg viewBox="0 0 760 470" width="100%" role="img" aria-label="'+t.hubCap+'">';
    s += '<text x="170" y="26" text-anchor="middle" '+M+' font-size="18" font-weight="700" fill="var(--naranja)">'+t.today+'</text>';
    const P = [[170,90],[45,180],[295,180],[45,330],[295,330],[170,420]];
    P.forEach(p => s += '<line x1="170" y1="255" x2="'+p[0]+'" y2="'+p[1]+'" stroke="var(--naranja)" stroke-width="3"/>');
    P.forEach((p,i) => s += '<circle cx="'+p[0]+'" cy="'+p[1]+'" r="42" fill="var(--bg)" stroke="var(--line)" stroke-width="2"/><text x="'+p[0]+'" y="'+(p[1]+6)+'" text-anchor="middle" '+F+' font-size="15" font-weight="800" fill="var(--fg)">'+n[i]+'</text>');
    s += c(170,255,58,t.owner,"var(--naranja)","#0B0F14",19);
    s += '<path d="M360 255 L400 255" stroke="var(--muted)" stroke-width="3" marker-end="url(#ar)"/><defs><marker id="ar" markerWidth="10" markerHeight="10" refX="6" refY="5" orient="auto"><path d="M0 0 L10 5 L0 10 z" fill="var(--muted)"/></marker></defs>';
    s += '<text x="590" y="26" text-anchor="middle" '+M+' font-size="18" font-weight="700" fill="var(--acc)">'+t.sys+'</text>';
    const Q = [[480,120],[700,120],[700,390],[480,390]];
    s += '<path d="M480 120 L700 120 L700 390 L480 390 Z" fill="none" stroke="var(--lima)" stroke-width="3"/>';
    Q.forEach(q => s += '<line x1="590" y1="255" x2="'+q[0]+'" y2="'+q[1]+'" stroke="var(--lima)" stroke-width="2" stroke-dasharray="6 6"/>');
    Q.forEach((q,i) => s += c(q[0],q[1],48,n2[i],"var(--lima)","#0B0F14",15));
    s += c(590,255,52,t.strat,"var(--fg)","var(--bg)",15);
    return '<div class="card vis-hub"><div>'+s+'</svg></div><p class="muted" style="margin-top:6px">'+t.hubCap+'</p></div>';
  }

  function route(L, C) {
    const t = T[L], S = C.m.steps;
    const nodes = S.map((s,i) => '<div class="rnode"><div class="rdot'+(i===0?" on":"")+'">'+s[0]+'</div><b>'+s[1]+'</b><span>'+s[2].split("·")[0].trim()+'</span></div>').join("") +
      '<div class="rnode"><div class="rdot int">7·8</div><b>'+t.w78.split("·")[1].trim()+'</b><span>'+t.w78.split("·")[0].trim()+'</span></div>' +
      '<div class="rnode"><div class="rdot fin">🏁</div><b>'+t.finish+'</b><span>'+t.finishSub+'</span></div>';
    return '<div class="route"><span class="eyebrow">'+t.route+'</span><div class="rtrack">'+nodes+'</div></div>';
  }

  function week(L, pctLabel) {
    const t = T[L], col = ["var(--line)","var(--lima)","var(--line)","var(--azul)","var(--violeta)"];
    const strip = t.days.map((d,i) => '<div class="wday"><span class="dname">'+d+'</span><div class="dblock" style="background:'+col[i]+';'+(i===1?"color:#0B0F14":"")+(i===3||i===4?"color:#0B0F14":"")+'"><b>'+t.dayT[i][0]+'</b><span>'+t.dayT[i][1]+'</span></div></div>').join("");
    const r = 70, C2 = 2*Math.PI*r, a = .7*C2;
    const donut = '<svg viewBox="0 0 180 180" width="170" height="170" role="img" aria-label="70% '+t.prac+'"><circle cx="90" cy="90" r="'+r+'" fill="none" stroke="var(--azul)" stroke-width="26"/><circle cx="90" cy="90" r="'+r+'" fill="none" stroke="var(--lima)" stroke-width="26" stroke-dasharray="'+a.toFixed(1)+' '+(C2-a).toFixed(1)+'" transform="rotate(-90 90 90)"/><text x="90" y="92" text-anchor="middle" '+M+' font-size="34" font-weight="700" fill="var(--fg)">70%</text><text x="90" y="116" text-anchor="middle" '+F+' font-size="13" font-weight="700" fill="var(--muted)">'+t.prac+'</text></svg>';
    return '<div class="weekvis"><div class="card"><div style="display:flex;justify-content:space-between;align-items:baseline;gap:10px;flex-wrap:wrap"><h3>'+t.weekT+'</h3><span class="chip">'+t.hours+'</span></div><div class="wstrip">'+strip+'</div></div><div class="card" style="display:flex;flex-direction:column;align-items:center;justify-content:center;gap:10px">'+donut+'<div class="legend"><span><i style="background:var(--azul)"></i>'+pctLabel[0]+'</span><span><i style="background:var(--lima)"></i>'+pctLabel[1]+'</span></div></div></div>';
  }

  function radar(L) {
    const t = T[L], cx = 160, cy = 150, R = 115, sc = [40,60,35,55,30,45], lab = ["E","S","C","A","L","A"];
    const pt = (i,v) => { const a = (-90 + 60*i) * Math.PI/180; return [cx + R*v/100*Math.cos(a), cy + R*v/100*Math.sin(a)]; };
    let s = '<svg viewBox="0 0 320 300" width="100%" style="max-width:340px" role="img" aria-label="'+t.radarS+'">';
    [33,66,100].forEach(l => s += '<polygon points="'+[0,1,2,3,4,5].map(i => pt(i,l).map(n=>n.toFixed(0)).join(",")).join(" ")+'" fill="none" stroke="var(--line)" stroke-width="2"/>');
    s += '<polygon points="'+sc.map((v,i) => pt(i,v).map(n=>n.toFixed(0)).join(",")).join(" ")+'" fill="var(--lima)" fill-opacity=".55" stroke="var(--lima)" stroke-width="3"/>';
    lab.forEach((l,i) => { const p = pt(i,122); s += '<text x="'+p[0].toFixed(0)+'" y="'+(p[1]+7).toFixed(0)+'" text-anchor="middle" font-family="Bricolage Grotesque, sans-serif" font-size="20" font-weight="800" fill="var(--fg)">'+l+'</text>'; });
    s += '</svg>';
    return '<div class="card radarvis"><div>'+s+'</div><div><span class="eyebrow">Escala</span><h3 style="margin:6px 0">'+t.radarT+'</h3><div style="font-family:JetBrains Mono,monospace;font-size:44px;font-weight:700;color:var(--acc)">44<span style="font-size:20px;color:var(--muted)">/100</span></div><p class="small">'+t.radarS+'</p></div></div>';
  }

  function ba(L) {
    const t = T[L];
    return '<div class="ba"><div class="bah"><span>'+t.baT[0]+'</span><span></span><span>'+t.baT[1]+'</span></div>' +
      t.ba.map(r => '<div class="bar2"><div class="b0">'+r[0]+'</div><div class="arr">→</div><div class="b1">'+r[1]+'</div></div>').join("") + '</div>';
  }

  const CSS = `
.vis-hub{margin-top:24px}
.route{margin-top:30px}
.rtrack{display:grid;grid-template-columns:repeat(8,minmax(0,1fr));gap:8px;position:relative;margin-top:16px}
.rtrack::before{content:"";position:absolute;left:5%;right:5%;top:30px;height:4px;background:linear-gradient(90deg,var(--lima),var(--azul),var(--violeta));border-radius:4px}
.rnode{position:relative;text-align:center;display:flex;flex-direction:column;align-items:center;gap:4px}
.rdot{width:60px;height:60px;border-radius:50%;display:grid;place-items:center;background:var(--bg);border:3px solid var(--lima);font-family:"Bricolage Grotesque",sans-serif;font-weight:800;font-size:26px;color:var(--fg);position:relative;z-index:1}
.rdot.on{background:var(--lima);color:#0B0F14}.rdot.int{border-color:var(--azul);font-size:17px}.rdot.fin{border-color:var(--violeta);background:var(--violeta);font-size:24px}
.rnode b{font-size:14px;line-height:1.2;margin-top:6px}.rnode span{font-size:12px;color:var(--muted);font-family:"JetBrains Mono",monospace}
@media(max-width:860px){.rtrack{grid-template-columns:1fr;gap:14px}.rtrack::before{left:28px;right:auto;top:10px;bottom:10px;width:4px;height:auto;background:linear-gradient(180deg,var(--lima),var(--azul),var(--violeta))}.rnode{flex-direction:row;text-align:left;gap:14px}.rnode b{margin:0}}
.weekvis{display:grid;grid-template-columns:minmax(0,1.8fr) minmax(0,.7fr);gap:16px;margin-top:22px}
@media(max-width:860px){.weekvis{grid-template-columns:1fr}}
.wstrip{display:grid;grid-template-columns:repeat(5,minmax(0,1fr));gap:8px;margin-top:14px}
@media(max-width:560px){.wstrip{grid-template-columns:1fr}}
.wday .dname{font-family:"JetBrains Mono",monospace;font-size:12px;color:var(--muted);font-weight:700}
.dblock{border-radius:14px;padding:14px 12px;min-height:110px;margin-top:6px;display:flex;flex-direction:column;justify-content:flex-end;gap:4px}
.dblock b{font-size:16px}.dblock span{font-size:12.5px;opacity:.85}
.radarvis{display:grid;grid-template-columns:minmax(0,1fr) minmax(0,1fr);gap:20px;align-items:center;margin-top:20px}
@media(max-width:760px){.radarvis{grid-template-columns:1fr}}
.ba{margin-top:24px;display:grid;gap:10px}
.bah{display:grid;grid-template-columns:1fr 50px 1fr;font-family:"JetBrains Mono",monospace;font-size:12.5px;font-weight:700;text-transform:uppercase;letter-spacing:.08em}
.bah span:first-child{color:var(--naranja)}.bah span:last-child{color:var(--acc)}
.bar2{display:grid;grid-template-columns:1fr 50px 1fr;align-items:stretch}
.b0,.b1{padding:14px 16px;border-radius:14px;font-weight:700}
.b0{background:rgba(255,122,69,.12);border:1px solid rgba(255,122,69,.35);text-decoration:line-through;text-decoration-color:rgba(255,122,69,.6);color:var(--muted)}
.b1{background:rgba(198,244,50,.12);border:1px solid var(--lima)}
.arr{display:grid;place-items:center;font-size:22px;color:var(--acc);font-weight:800}`;
  const st = document.createElement("style"); st.textContent = CSS; document.head.appendChild(st);
  return { hub, route, week, radar, ba };
})();
