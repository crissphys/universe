/* UNIverse · /reuniones. Habla con workers/reuniones por WebSocket; el video va por WebRTC. */
(function () {
  'use strict';
  var $ = function (id) { return document.getElementById(id); };
  var video = $('video'), log = $('log'), form = $('form'), input = $('text');
  var ws, retry = 1000, pongAt = 0, authed = null;
  var live = null, me = { name: null, host: false }, people = 0;
  var joined = false, watching = null, viewPc = null, watchTimer = null;   // quien mira
  var cam = null, onAir = false, hostPc = null, myId = null;                // quien transmite
  var ICE = { iceServers: [{ urls: 'stun:stun.cloudflare.com:3478' }], bundlePolicy: 'max-bundle' };

  function token() { try { return localStorage.getItem('universe_auth_token'); } catch (e) { return null; } }
  function send(data) { if (ws && ws.readyState === 1) ws.send(JSON.stringify(data)); }
  function note(text) { $('note').textContent = text || ''; }

  /* ---------- conexión ---------- */
  function connect() {
    ws = new WebSocket(location.origin.replace(/^http/, 'ws') + '/api/reuniones');
    ws.onopen = function () { retry = 1000; pongAt = Date.now(); authed = null; note(''); auth(); draw(); };
    ws.onmessage = function (e) {
      if (e.data === 'pong') { pongAt = Date.now(); return; }
      var m = JSON.parse(e.data);
      if (on[m.t]) on[m.t](m);
    };
    ws.onclose = function () {
      draw();
      note('Sin conexión con la sala. Reintentando…');
      setTimeout(connect, retry);
      retry = Math.min(retry * 2, 15000);
    };
  }
  setInterval(function () {
    if (!ws || ws.readyState !== 1) return;
    if (Date.now() - pongAt > 45000) ws.close(); else ws.send('ping');
  }, 20000);

  function auth() {
    var t = token();
    if (!t || t === authed || !ws || ws.readyState !== 1) return;
    authed = t;
    send({ t: 'auth', token: t });
  }
  addEventListener('universe-google-auth', auth);

  var on = {
    state: function (m) { log.textContent = ''; m.chat.forEach(addMsg); on.live(m, true); },
    live: function (m, first) {
      live = m.live;
      if (!first && onAir && live && live.id !== myId) { stopCam(); note('Otra persona empezó a transmitir.'); }
      if (!live || live.id !== watching) dropView();
      if (live && joined && !onAir && !viewPc) watch();
      draw();
    },
    me: function (m) {
      me = m;
      if (onAir) publish(); // volvió la conexión: se transmite de nuevo con la misma cámara
      draw();
    },
    offer: onOffer,
    answer: function (m) { myId = m.id; if (hostPc) hostPc.setRemoteDescription({ type: 'answer', sdp: m.sdp }).catch(failed); },
    msg: function (m) { addMsg(m.msg); },
    gone: function (m) { m.ids.forEach(function (id) { var li = document.querySelector('[data-id="' + id + '"]'); if (li) li.remove(); }); draw(); },
    pulse: function (m) { people = m.n; Object.keys(m.counts).forEach(function (e) { burst(e, m.counts[e]); }); draw(); },
    error: function (m) {
      if (m.op === 'auth') { authed = null; setTimeout(auth, 5000); return; }
      if (m.op === 'watch') { if (live && joined) later(); return; }
      if (m.op === 'publish') { failed(); return; }
      if (m.op === 'say') note({ login: 'Entra con tu cuenta para comentar.', closed: 'La reunión todavía no empieza.', muted: 'No puedes comentar en esta reunión.', wait: 'Espera un segundo entre comentarios.' }[m.code] || 'No se envió. Inténtalo otra vez.');
    }
  };

  /* ---------- mirar ---------- */
  function watch() { clearTimeout(watchTimer); send({ t: 'watch' }); }
  function later() { clearTimeout(watchTimer); watchTimer = setTimeout(function () { if (live && joined && !onAir) { dropView(); watch(); draw(); } }, 3000); }
  function dropView() {
    clearTimeout(watchTimer);
    if (viewPc) { viewPc.close(); viewPc = null; }
    watching = null;
    if (!cam) video.srcObject = null;
  }
  function onOffer(m) {
    if (!live || m.id !== live.id || cam) return;
    dropView();
    var pc = viewPc = new RTCPeerConnection(ICE), stream = new MediaStream();
    watching = m.id;
    video.srcObject = stream;
    video.muted = false;
    pc.ontrack = function (e) {
      stream.addTrack(e.track);
      if (e.track.kind === 'video') e.track.onmute = e.track.onunmute = draw;
      play();
    };
    pc.onconnectionstatechange = function () { if (pc === viewPc && pc.connectionState === 'failed') later(); draw(); };
    pc.setRemoteDescription({ type: 'offer', sdp: m.sdp })
      .then(function () { return pc.createAnswer(); })
      .then(function (a) { return pc.setLocalDescription(a); })
      .then(function () { send({ t: 'answer', sdp: pc.localDescription.sdp }); })
      .catch(function () { if (pc === viewPc) later(); });
  }
  function play() {
    video.play().catch(function (e) {
      if (e.name !== 'NotAllowedError') return;
      video.muted = true; // el navegador no deja sonar sin un toque
      video.play().catch(function () {});
      draw();
    });
  }

  /* ---------- transmitir ---------- */
  function openCam() {
    note('');
    if (!navigator.mediaDevices) { note('Este navegador no permite usar la cámara.'); return; }
    navigator.mediaDevices.getUserMedia({
      video: { width: { ideal: 1280 }, height: { ideal: 720 }, frameRate: { ideal: 30 } },
      audio: { echoCancellation: true, noiseSuppression: true, autoGainControl: true }
    }).then(function (stream) {
      joined = false; dropView();
      cam = stream;
      video.srcObject = stream; video.muted = true; play();
      draw();
    }).catch(function (e) {
      note(e.name === 'NotAllowedError' ? 'Permite el acceso a la cámara y al micrófono en tu navegador.' : e.name === 'NotFoundError' ? 'No se encontró una cámara con micrófono.' : 'No se pudo abrir la cámara. Cierra otras apps que la usen.');
    });
  }
  function publish() {
    if (hostPc) hostPc.close();
    onAir = true; myId = null;
    var pc = hostPc = new RTCPeerConnection(ICE);
    var senders = cam.getTracks().map(function (track) {
      return { name: track.kind, tr: pc.addTransceiver(track, {
        direction: 'sendonly',
        sendEncodings: track.kind === 'video' ? [{ rid: 'a', maxBitrate: 1200000 }, { rid: 'b', maxBitrate: 200000, scaleResolutionDownBy: 3 }] : undefined
      }) };
    });
    pc.onconnectionstatechange = function () {
      if (pc !== hostPc) return;
      if (pc.connectionState === 'connected') send({ t: 'live' });
      if (pc.connectionState === 'failed') publish();
    };
    pc.createOffer().then(function (o) { return pc.setLocalDescription(o); }).then(function () {
      send({ t: 'publish', sdp: pc.localDescription.sdp, tracks: senders.map(function (s) { return { mid: s.tr.mid, name: s.name }; }) });
    }).catch(failed);
    draw();
  }
  function failed() {
    if (!onAir) return;
    onAir = false;
    if (hostPc) { hostPc.close(); hostPc = null; }
    note('No se pudo empezar la transmisión. Inténtalo otra vez.');
    draw();
  }
  function stopCam() {
    if (hostPc) { hostPc.close(); hostPc = null; }
    if (cam) cam.getTracks().forEach(function (t) { t.stop(); });
    cam = null; onAir = false; video.srcObject = null;
    draw();
  }
  function toggle(kind) { cam.getTracks().forEach(function (t) { if (t.kind === kind) t.enabled = !t.enabled; }); draw(); }
  function enabled(kind) { return !!cam && cam.getTracks().some(function (t) { return t.kind === kind && t.enabled; }); }
  addEventListener('beforeunload', function (e) { if (onAir) e.preventDefault(); });

  /* ---------- comentarios y reacciones ---------- */
  function addMsg(m) {
    var end = log.scrollHeight - log.scrollTop - log.clientHeight < 80;
    var li = document.createElement('li'), name = document.createElement('b'), text = document.createElement('span');
    li.dataset.id = m.id;
    if (m.host) li.className = 'host';
    name.textContent = m.name; text.textContent = m.text;
    li.append(name, text);
    if (!m.host) {
      var b = document.createElement('button');
      b.type = 'button'; b.className = 'mute'; b.textContent = 'Silenciar';
      b.setAttribute('aria-label', 'Silenciar a ' + m.name + ' y quitar sus comentarios');
      li.append(b);
    }
    log.append(li);
    while (log.children.length > 200) log.firstChild.remove();
    if (end) log.scrollTop = log.scrollHeight;
    $('empty').hidden = true;
  }
  function burst(emoji, count) {
    for (var i = 0; i < Math.min(count, 10); i++) {
      var s = document.createElement('span');
      s.textContent = emoji;
      s.style.setProperty('--x', Math.round(Math.random() * 90) + 'px');
      s.style.animationDelay = i * 70 + 'ms';
      s.addEventListener('animationend', s.remove);
      $('float').append(s);
    }
  }

  log.addEventListener('click', function (e) { if (e.target.closest('.mute')) send({ t: 'mute', id: e.target.closest('li').dataset.id }); });
  form.addEventListener('submit', function (e) {
    e.preventDefault();
    if (!input.value.trim() || !ws || ws.readyState !== 1) return;
    note('');
    send({ t: 'say', text: input.value });
    input.value = '';
  });
  $('reacts').addEventListener('click', function (e) { var b = e.target.closest('button'); if (b) send({ t: 'react', e: b.textContent }); });
  $('join').addEventListener('click', function () { joined = true; watch(); draw(); });
  $('sound').addEventListener('click', function () { video.muted = false; draw(); });
  $('cam').addEventListener('click', openCam);
  $('go').addEventListener('click', function () { note(''); publish(); });
  $('cancel').addEventListener('click', stopCam);
  $('mic').addEventListener('click', function () { toggle('audio'); });
  $('pic').addEventListener('click', function () { toggle('video'); });
  $('end').addEventListener('click', function () { if (confirm('¿Terminar la reunión para todos?')) { send({ t: 'end' }); stopCam(); } });
  video.addEventListener('volumechange', draw);

  /* ---------- pantalla ---------- */
  function show(id, yes) { $(id).hidden = !yes; }
  function draw() {
    var up = !!ws && ws.readyState === 1, ready = onAir && live && live.id === myId;
    var frozen = viewPc && viewPc.getReceivers().some(function (r) { return r.track.kind === 'video' && r.track.muted; });
    var connected = viewPc && viewPc.connectionState === 'connected';
    document.documentElement.classList.toggle('is-host', me.host);
    video.controls = !!viewPc && !cam;
    video.classList.toggle('mirror', !!cam);
    $('badge').textContent = live ? 'En vivo' : 'Sin transmisión';
    $('badge').classList.toggle('on', !!live);
    $('people').textContent = up && people ? people + (people === 1 ? ' persona' : ' personas') : '';

    $('status').textContent = cam ? (onAir && !ready ? 'Conectando…' : '')
      : !up ? 'Conectando…'
      : !live ? (joined ? 'Esperando la transmisión…' : 'La reunión todavía no empieza')
      : !joined ? 'La reunión está en vivo'
      : !connected ? 'Conectando…' : frozen ? 'Se cortó la señal. Esperando…' : '';
    show('status', $('status').textContent);
    show('join', up && !joined && !cam);
    $('join').textContent = live ? 'Unirse' : 'Entrar y esperar';
    show('sound', viewPc && !cam && video.muted);

    show('cam', me.host && !cam);
    show('go', cam && !onAir);
    show('cancel', cam && !onAir);
    show('mic', cam); show('pic', cam); show('end', onAir);
    $('go').disabled = !up;
    $('mic').textContent = enabled('audio') ? 'Apagar micrófono' : 'Prender micrófono';
    $('pic').textContent = enabled('video') ? 'Apagar cámara' : 'Prender cámara';
    show('tools', me.host || cam);

    show('form', me.name); show('login', !me.name);
    input.placeholder = 'Comentar como ' + me.name;
    input.disabled = $('sendbtn').disabled = !up || !live;
    Array.prototype.forEach.call($('reacts').children, function (b) { b.disabled = !up || !live; });
    show('empty', !log.children.length);
  }

  connect();
  draw();
})();
