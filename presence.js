/* =====================================================================
   PRÉSENCE DES JOUEURS — brique commune copiée dans chaque jeu
   (même fichier dans chaque dossier de jeu : aucun jeu n'en importe un autre).
   - Télé : annonces animées (arrivée, perte de connexion, retour, départ)
            et panneau de l'organisateur (connectés / déconnectés / partis).
   - Téléphone : bouton « Quitter la partie » avec confirmation,
                 écran « Tu as quitté la partie », petits messages.
   Aucune dépendance : s'utilise avec window.Presence.
   ===================================================================== */
(function(){
  if (window.Presence) return;
  // Adresse de la page d'accueil des jeux : <script src="presence.js" data-home="../jeux/">
  const me = document.currentScript;
  const HOME = new URL((me && me.dataset.home) || '../jeux/', location.href).href;
  const goHome = () => { location.href = HOME };
  const esc = s => String(s == null ? '' : s).replace(/[&<>"']/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
  const css = `
.pr-news{position:fixed;left:50%;top:max(14px,env(safe-area-inset-top));transform:translateX(-50%);z-index:9000;display:flex;flex-direction:column;align-items:center;gap:8px;pointer-events:none;width:min(94vw,760px)}
.pr-news div{background:#fff;color:#241238;border-radius:999px;padding:10px 22px;font:600 clamp(16px,1.6vw,28px)/1.25 system-ui,sans-serif;box-shadow:0 10px 30px rgba(0,0,0,.35);display:flex;align-items:center;gap:10px;animation:prIn .45s cubic-bezier(.2,1.4,.4,1) both;max-width:100%}
.pr-news div.out{animation:prOut .4s ease forwards}
.pr-news .join{background:#c8f7c5}.pr-news .lost{background:#ffd6a5}.pr-news .back{background:#bde4ff}.pr-news .left{background:#e3d5ff}.pr-news .info{background:#fff3b0}
.pr-news b{font-weight:800}
@keyframes prIn{0%{transform:translateY(-30px) scale(.6);opacity:0}100%{transform:none;opacity:1}}
@keyframes prOut{to{transform:translateY(-20px);opacity:0}}
.pr-ov{position:fixed;inset:0;z-index:9100;background:rgba(10,4,20,.72);display:grid;place-items:center;padding:14px;animation:prFade .2s}
@keyframes prFade{from{opacity:0}}
.pr-box{background:#fff;color:#241238;border-radius:26px;padding:clamp(16px,2vw,30px);width:min(96vw,980px);max-height:92vh;overflow:auto;font:16px/1.35 system-ui,sans-serif;box-shadow:0 20px 60px rgba(0,0,0,.5)}
.pr-box h2{margin:0 0 6px;font-size:clamp(22px,2.2vw,34px)}
.pr-box h3{margin:16px 0 8px;font-size:clamp(17px,1.5vw,24px)}
.pr-box .pr-sub{color:#6b5a7a;margin:0 0 6px}
.pr-list{display:grid;grid-template-columns:repeat(auto-fill,minmax(230px,1fr));gap:8px}
.pr-row{display:flex;align-items:center;gap:10px;border-radius:16px;padding:8px 10px;background:#f4eefa;min-width:0}
.pr-row .pr-av{width:38px;height:38px;flex:none;border-radius:50%;display:grid;place-items:center;font-size:22px;font-weight:800;color:#241238}
.pr-row .pr-nm{flex:1;min-width:0;overflow:hidden;text-overflow:ellipsis;white-space:nowrap;font-weight:700}
.pr-row .pr-nm small{display:block;font-weight:500;color:#6b5a7a}
.pr-row.off{background:#fff1e0}.pr-row.left{background:#eee;opacity:.75}
.pr-row button,.pr-btns button,.pr-confirm button{border:0;border-radius:999px;padding:8px 14px;font:700 15px system-ui,sans-serif;cursor:pointer;background:#241238;color:#fff}
.pr-row button.ghost{background:#e4dbef;color:#241238}
.pr-btns{display:flex;flex-wrap:wrap;gap:10px;margin-top:18px;justify-content:flex-end}
.pr-btns button{padding:12px 22px;font-size:18px}
.pr-btns .danger,.pr-confirm .danger{background:#e0245e}
.pr-btns .ghost,.pr-confirm .ghost{background:#e4dbef;color:#241238}
.pr-empty{color:#8a7a99;font-style:italic}
.pr-dock[hidden]{display:none!important}
.pr-dock{position:fixed;left:max(12px,env(safe-area-inset-left));bottom:max(12px,env(safe-area-inset-bottom));z-index:8900;display:flex;gap:8px}
.pr-dock button,.pr-home{border:0;border-radius:14px;padding:9px 16px;font:800 clamp(14px,1.1vw,18px) system-ui,sans-serif;cursor:pointer;background:#fff;color:#1d0f45;box-shadow:0 6px 20px rgba(0,0,0,.35);letter-spacing:.02em}
.pr-dock .pr-end{background:#ff5d73;color:#fff}
@media (max-width:900px){.pr-dock button{padding:7px 12px;font-size:13px}.pr-dock.lift{bottom:calc(84px + env(safe-area-inset-bottom))}}
.pr-confirm .gold{background:#ffc93c;color:#1d0f45}
.pr-qrow{display:flex;gap:10px;justify-content:center;flex-wrap:wrap;margin:14px auto 0}
.pr-qrow .pr-quit{margin:0}
.pr-qrow .pr-home{box-shadow:none;border:2px solid currentColor;background:transparent;color:inherit;opacity:.75;padding:8px 16px;font:700 15px system-ui,sans-serif}
.pr-endscr{min-height:100dvh;display:grid;place-items:center;text-align:center;padding:24px;font:18px/1.4 system-ui,sans-serif}
.pr-endscr .pr-ic{font-size:72px}
.pr-endscr button{border:0;border-radius:999px;padding:14px 26px;font:700 18px system-ui,sans-serif;background:#ffe14d;color:#241238;cursor:pointer;margin:14px 6px 0}
.pr-quit{background:transparent!important;border:2px solid currentColor!important;color:inherit!important;opacity:.75;border-radius:999px!important;padding:8px 16px!important;font:600 15px system-ui,sans-serif!important;cursor:pointer;margin:14px auto 0;display:block}
.pr-confirm{background:#fff;color:#241238;border-radius:24px;padding:22px;width:min(92vw,420px);text-align:center;font:17px/1.4 system-ui,sans-serif}
.pr-confirm h2{margin:0 0 8px;font-size:24px}
.pr-confirm .pr-btns{justify-content:center}
.pr-toast{position:fixed;left:50%;bottom:calc(90px + env(safe-area-inset-bottom));transform:translateX(-50%);z-index:9050;background:#241238;color:#fff;border-radius:999px;padding:10px 18px;font:600 15px system-ui,sans-serif;max-width:92vw;text-align:center;animation:prIn .35s both}
.pr-leftscr{min-height:100dvh;display:grid;place-items:center;text-align:center;padding:24px;font:18px/1.4 system-ui,sans-serif}
.pr-leftscr .pr-ic{font-size:64px}
.pr-req{position:fixed;right:max(14px,env(safe-area-inset-right));bottom:max(14px,env(safe-area-inset-bottom));z-index:9050;display:flex;flex-direction:column;gap:10px;width:min(92vw,420px)}
.pr-req>div{background:#fff;color:#241238;border-radius:22px;padding:14px 16px;box-shadow:0 12px 40px rgba(0,0,0,.45);font:600 18px/1.3 system-ui,sans-serif;animation:prIn .45s cubic-bezier(.2,1.4,.4,1) both}
.pr-req .pr-btns{margin-top:10px;justify-content:flex-end}.pr-req .pr-btns button{padding:9px 18px;font-size:16px}
.pr-req .ok{background:#1fa35b}
.pr-waitscr{min-height:100dvh;display:grid;place-items:center;text-align:center;padding:24px;font:18px/1.4 system-ui,sans-serif}
.pr-waitscr .pr-ic{font-size:64px;animation:prPulse 1.6s ease-in-out infinite}
@keyframes prPulse{50%{transform:scale(1.12)}}
.pr-leftscr button{border:0;border-radius:999px;padding:14px 26px;font:700 18px system-ui,sans-serif;background:#ffe14d;color:#241238;cursor:pointer;margin-top:14px}
`;
  function addCss(){ if (document.getElementById('pr-css')) return; const s = document.createElement('style'); s.id = 'pr-css'; s.textContent = css; document.head.append(s) }

  /* ---------- Télé : annonces ---------- */
  let news = null;
  function announce(html, kind){
    addCss();
    if (!news || !news.isConnected){ news = document.createElement('div'); news.className = 'pr-news'; news.setAttribute('aria-live', 'polite'); document.body.append(news) }
    const d = document.createElement('div'); d.className = kind || 'info'; d.innerHTML = html; news.append(d);
    while (news.children.length > 3) news.firstChild.remove();
    setTimeout(() => { d.classList.add('out'); setTimeout(() => d.remove(), 450) }, kind === 'lost' ? 5000 : 3600);
  }
  const ICON = {join:'👋', lost:'📶', back:'🔌', left:'🚪', info:'ℹ️', wait:'⏳', absent:'⏱️', gone:'🗑️', out:'💀', skip:'⏭️'};
  const TXT = {
    join: n => `<b>${esc(n)}</b> a rejoint la partie !`,
    lost: n => `<b>${esc(n)}</b> a perdu la connexion. En attente de reconnexion…`,
    back: n => `<b>${esc(n)}</b> est de retour !`,
    left: n => `<b>${esc(n)}</b> a quitté la partie.`,
    kick: n => `<b>${esc(n)}</b> a été retiré de la partie.`,
    late: n => `<b>${esc(n)}</b> n'est pas en ligne au lancement : rendez-vous à la prochaine partie.`,
    wait: n => `<b>${esc(n)}</b> attend la prochaine partie.`,
    gone: n => `<b>${esc(n)}</b> a été retiré de la partie : ses cartes sont défaussées.`,
    absent: n => `<b>${esc(n)}</b> est absent depuis 2 minutes : l'organisateur peut le retirer (bouton 👥).`
  };
  function event(kind, name){ announce(`<span>${ICON[kind] || ICON.info}</span><span>${(TXT[kind] || TXT.join)(name)}</span>`, ['kick','late','wait','gone','absent'].includes(kind) ? 'info' : kind) }
  const plain = (kind, name) => (TXT[kind] || TXT.join)(name).replace(/<[^>]+>/g, '');

  /* ---------- Télé : panneau de l'organisateur ---------- */
  let panel = null;
  function ago(t){ if (!t) return ''; const s = Math.round((Date.now() - t)/1000); return s < 60 ? `depuis ${s} s` : `depuis ${Math.floor(s/60)} min` }
  function openPanel(o){ panel = o; drawPanel() }
  function closePanel(){ if (panel && panel.el) panel.el.remove(); panel = null }
  function drawPanel(){
    if (!panel) return;
    addCss();
    const P = panel.players() || [];
    const on = P.filter(p => p.status === 'on'), off = P.filter(p => p.status === 'off'), gone = P.filter(p => p.status === 'left');
    const av = p => `<span class="pr-av" style="background:${esc(p.color || '#ffe14d')}">${esc(p.av || (p.name || '?')[0].toUpperCase())}</span>`;
    const row = (p, cls, sub) => `<div class="pr-row ${cls}">${av(p)}<span class="pr-nm">${esc(p.name)}<small>${sub}</small></span>
      ${p.status === 'on' && panel.onNudge ? `<button class="ghost" data-pr-nudge="${esc(p.id)}" title="Faire vibrer son téléphone">🔔 Relancer</button>` : ''}
      ${panel.canKick && panel.canKick(p) ? `<button data-pr-kick="${esc(p.id)}" title="Retirer définitivement">Retirer</button>` : ''}</div>`;
    const sec = (t, list, cls, sub) => `<h3>${t} (${list.length})</h3>${list.length ? `<div class="pr-list">${list.map(p => row(p, cls, sub(p))).join('')}</div>` : '<p class="pr-empty">Personne</p>'}`;
    const html = `<div class="pr-box" role="dialog" aria-label="Joueurs">
      <h2>👥 Joueurs de la partie</h2><p class="pr-sub">${panel.note ? esc(panel.note) : ''}</p>
      ${sec('🟢 Connectés', on, '', p => p.info || 'connecté')}
      ${sec('🟠 Déconnectés', off, 'off', p => 'déconnecté ' + ago(p.since))}
      ${sec('🚪 Ont quitté la partie', gone, 'left', p => 'a quitté ' + ago(p.since))}
      <div class="pr-btns">${(panel.actions || []).map((a, i) => `<button class="${a.cls || ''}" data-pr-act="${i}">${esc(a.label)}</button>`).join('')}<button class="ghost" data-pr-close>Fermer</button></div></div>`;
    if (!panel.el){
      panel.el = document.createElement('div'); panel.el.className = 'pr-ov';
      panel.el.addEventListener('click', e => {
        if (!panel) return;
        const b = e.target.closest('button');
        if (e.target === panel.el || (b && b.hasAttribute('data-pr-close'))){ closePanel(); return }
        if (!b) return;
        if (b.dataset.prKick){
          if (b.dataset.armed){ panel.onKick(b.dataset.prKick); drawPanel() }
          else { b.dataset.armed = '1'; b.textContent = 'Confirmer ?'; b.classList.add('danger') }
          return;
        }
        if (b.dataset.prNudge){ panel.onNudge(b.dataset.prNudge); b.textContent = '✓ Relancé'; return }
        if (b.dataset.prAct){
          const a = panel.actions[+b.dataset.prAct];
          if (a.confirm && !b.dataset.armed){ b.dataset.armed = '1'; b.textContent = a.confirm; b.classList.add('danger'); return }
          closePanel(); a.run();
        }
      });
      document.body.append(panel.el);
    }
    panel.el.innerHTML = html;
  }
  setInterval(() => { if (panel && panel.el && !panel.el.querySelector('[data-armed]')) drawPanel() }, 5000);
  function refresh(){ if (panel && panel.el && !panel.el.querySelector('[data-armed]')) drawPanel() }

  /* ---------- Téléphone ---------- */
  function toast(t){
    addCss();
    document.querySelector('.pr-toast')?.remove();
    const d = document.createElement('div'); d.className = 'pr-toast'; d.textContent = t; document.body.append(d);
    setTimeout(() => d.remove(), 3200);
  }
  function nudged(){
    toast('🔔 L\'organisateur t\'attend !');
    try { navigator.vibrate && navigator.vibrate([200,100,200,100,300]) } catch(e){}
    try { const A = window.AudioContext || window.webkitAudioContext, a = new A(), o = a.createOscillator(), g = a.createGain();
      o.frequency.value = 880; g.gain.value = .15; o.connect(g); g.connect(a.destination); o.start(); o.stop(a.currentTime + .25) } catch(e){}
  }
  const quitButton = () => `<div class="pr-qrow"><button type="button" class="pr-home" data-pr-home>🏠 HOME</button><button type="button" class="pr-quit" data-pr-quit>🚪 Quitter la partie</button></div>`;
  /* Fenêtre de confirmation générique */
  function confirm(title, text, yes, onYes, no, noCls){
    addCss();
    const ov = document.createElement('div'); ov.className = 'pr-ov';
    ov.innerHTML = `<div class="pr-confirm" role="alertdialog"><h2>${esc(title)}</h2><p>${esc(text)}</p>
      <div class="pr-btns"><button class="${noCls || 'ghost'}" data-no>${esc(no || 'Annuler')}</button><button class="danger" data-yes>${esc(yes)}</button></div></div>`;
    ov.addEventListener('click', e => { if (e.target === ov || e.target.closest('[data-no]')) ov.remove(); else if (e.target.closest('[data-yes]')){ ov.remove(); onYes() } });
    document.body.append(ov);
  }
  /* Télé : boutons toujours visibles « 🏠 HOME » et « 🏁 Terminer la partie ».
     o = {busy: () => bool (des joueurs sont là), onEnd: () => void (ferme le salon pour tous)} */
  let dockEl = null, dockO = null;
  function dock(o){
    addCss(); dockO = o;
    if (!dockEl || !dockEl.isConnected){
      dockEl = document.createElement('div'); dockEl.className = 'pr-dock';
      dockEl.innerHTML = `<button type="button" data-pr-dhome title="Revenir à l'accueil des jeux">🏠 HOME</button><button type="button" class="pr-end" data-pr-dend title="Fermer la partie pour tout le monde">⏹ Terminer la partie</button>`;
      dockEl.querySelector('[data-pr-dhome]').onclick = () => {
        if (!dockO.busy || !dockO.busy()){ if (dockO.onEnd) dockO.onEnd(true); goHome(); return }
        confirm('Voulez-vous vraiment quitter la partie et revenir à l\'accueil ?', 'La partie sera terminée et le salon fermé pour tous les joueurs.', 'Quitter et revenir à l\'accueil', () => { dockO.onEnd(true); setTimeout(goHome, 700) }, 'Continuer la partie', 'gold');
      };
      dockEl.querySelector('[data-pr-dend]').onclick = () =>
        confirm('Terminer la partie et fermer le salon ?', 'Tous les téléphones afficheront « Le salon a été fermé par l\'organisateur ».', '⏹ Terminer la partie', () => dockO.onEnd(false), 'Continuer la partie', 'gold');
      document.body.append(dockEl);
    }
    dockEl.hidden = !!o.hidden;
    dockEl.classList.toggle('lift', !!o.lobby);   // au salon, au-dessus du bouton « Lancer » (écran étroit)
  }
  /* Écran « Partie terminée » (télé et téléphones) */
  function endedScreen(root, tv, onNew){
    addCss(); dock({hidden:true});
    root.innerHTML = `<div class="pr-endscr"><div><div class="pr-ic">🏁</div><h2>${tv ? 'Partie terminée' : 'Le salon a été fermé par l\'organisateur'}</h2>
      <p>${tv ? 'Le salon est fermé pour tous les joueurs.' : 'Merci d\'avoir joué !'}</p>
      <button type="button" data-pr-ehome>🏠 Revenir à l'accueil</button>${onNew ? '<button type="button" data-pr-enew>✨ Nouvelle partie</button>' : ''}</div></div>`;
    root.querySelector('[data-pr-ehome]').onclick = goHome;
    if (onNew) root.querySelector('[data-pr-enew]').onclick = onNew;
  }
  function confirmQuit(onYes){
    addCss();
    const ov = document.createElement('div'); ov.className = 'pr-ov';
    ov.innerHTML = `<div class="pr-confirm" role="alertdialog"><h2>Quitter la partie ?</h2><p>Les autres joueurs seront prévenus. Tu pourras revenir dans le salon plus tard.</p>
      <div class="pr-btns"><button class="ghost" data-no>Rester</button><button class="danger" data-yes>Quitter</button></div></div>`;
    ov.addEventListener('click', e => { if (e.target === ov || e.target.closest('[data-no]')) ov.remove(); else if (e.target.closest('[data-yes]')){ ov.remove(); onYes() } });
    document.body.append(ov);
  }
  // Branche le bouton « Quitter » rendu par quitButton() dans un conteneur
  function bindQuit(root, onYes){
    const r = root || document, b = r.querySelector('[data-pr-quit]'), h = r.querySelector('[data-pr-home]');
    if (b) b.onclick = () => confirmQuit(onYes);
    if (h) h.onclick = () => confirmHome(onYes);
  }
  // Téléphone : « 🏠 HOME » = quitter la partie (avec confirmation) puis revenir à l'accueil des jeux
  function confirmHome(onQuit){ confirm('Voulez-vous vraiment quitter la partie et revenir à l\'accueil ?', 'Les autres joueurs seront prévenus.', 'Quitter et revenir à l\'accueil', () => { onQuit(); setTimeout(goHome, 600) }, 'Continuer la partie', 'gold') }
  function leftScreen(root, onRejoin, title){
    addCss();
    root.innerHTML = `<div class="pr-leftscr"><div><div class="pr-ic">👋</div><h2>${esc(title || 'Tu as quitté la partie')}</h2>
      <p>Merci d'avoir joué ! Les autres joueurs ont été prévenus.</p><button type="button" data-rejoin>Revenir dans la partie</button><br><button type="button" class="pr-home" data-pr-home style="background:transparent;color:inherit;border:2px solid currentColor;box-shadow:none;margin-top:14px">🏠 HOME</button></div></div>`;
    root.querySelector('[data-rejoin]').onclick = onRejoin;
    root.querySelector('[data-pr-home]').onclick = goHome;
  }

  /* ---------- Télé : demandes d'arrivée en cours de partie (Accepter / Refuser) ---------- */
  let reqBox = null;
  const reqs = new Map();
  function request(id, name, onYes, onNo){
    addCss();
    if (reqs.has(id)) return;
    if (!reqBox || !reqBox.isConnected){ reqBox = document.createElement('div'); reqBox.className = 'pr-req'; document.body.append(reqBox) }
    const d = document.createElement('div');
    d.innerHTML = `🙋 <b>${esc(name)}</b> veut rejoindre la partie en cours.<div class="pr-btns"><button class="ghost" data-no>Plus tard</button><button class="ok" data-yes>Accepter</button></div>`;
    d.querySelector('[data-yes]').onclick = () => { dismiss(id); onYes() };
    d.querySelector('[data-no]').onclick = () => { dismiss(id); onNo() };
    reqs.set(id, d); reqBox.append(d);
  }
  function dismiss(id){ const d = reqs.get(id); if (d){ d.remove(); reqs.delete(id) } }
  function dismissAll(){ for (const id of [...reqs.keys()]) dismiss(id) }

  /* ---------- Téléphone : écran d'attente (prochaine partie, accord de l'organisateur) ---------- */
  function waitScreen(root, title, text){
    addCss();
    root.innerHTML = `<div class="pr-waitscr"><div><div class="pr-ic">⏳</div><h2>${esc(title)}</h2><p>${esc(text)}</p><button type="button" class="pr-home" data-pr-home style="background:transparent;color:inherit;border:2px solid currentColor;box-shadow:none;margin-top:14px">🏠 HOME</button></div></div>`;
    root.querySelector('[data-pr-home]').onclick = goHome;
  }

  window.Presence = {home: goHome, HOME, confirm, confirmHome, dock, endedScreen, request, dismiss, dismissAll, waitScreen, announce, event, plain, openPanel, closePanel, refresh, isOpen: () => !!panel, toast, nudged, quitButton, confirmQuit, bindQuit, leftScreen, esc};
})();
