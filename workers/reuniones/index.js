/* UNIverse · /reuniones: una sala en vivo. El video pasa por Cloudflare Realtime (SFU); este Worker firma las
   conexiones y reparte comentarios y reacciones por WebSocket. Nada se graba. */
const MAX_PEOPLE = 200; // shortcut: tope para no pasar el TB mensual gratis de Realtime; subirlo si la sala se llena
const MAX_PER_IP = 25; // un salón entero puede compartir la misma IP
const MAX_CHAT = 100;
const FORGET_MS = 3600000;
export const REACTIONS = ['👍', '❤️', '👏', '😂', '😮', '🙋'];

export default {
  fetch(request, env) {
    const url = new URL(request.url);
    if (url.pathname !== '/api/reuniones') return new Response('not_found', { status: 404 });
    if (request.headers.get('Upgrade') !== 'websocket') return new Response('websocket_required', { status: 426 });
    const origin = request.headers.get('Origin');
    if (!origin || new URL(origin).host !== url.host) return new Response('forbidden', { status: 403 });
    return env.SALA.get(env.SALA.idFromName('general')).fetch(request);
  }
};

const clean = (value, max) => String(value ?? '').replace(/[\u0000-\u001f\u007f\u202a-\u202e\u2066-\u2069]+/g, ' ').trim().slice(0, max);

// La sesión del sitio entrega los nombres con tilde como UTF-8 leído byte a byte ("JosÃ©").
export function fixUtf8(text) {
  if (/[^\u0000-\u00ff]/.test(text)) return text;
  try { return new TextDecoder('utf-8', { fatal: true }).decode(Uint8Array.from(text, c => c.charCodeAt(0))); } catch { return text; }
}

export class Sala {
  constructor(ctx, env) {
    this.ctx = ctx; this.env = env;
    this.last = new Map(); this.counts = {}; this.timer = null;
    ctx.setWebSocketAutoResponse(new WebSocketRequestResponsePair('ping', 'pong'));
    ctx.blockConcurrencyWhile(async () => { this.room = await ctx.storage.get('room') || { live: null, chat: [], muted: [] }; });
  }

  fetch(request) {
    const ip = request.headers.get('CF-Connecting-IP') || 'local';
    if (this.ctx.getWebSockets().length >= MAX_PEOPLE || this.ctx.getWebSockets(ip).length >= MAX_PER_IP) return new Response('full', { status: 503 });
    const [client, server] = Object.values(new WebSocketPair());
    this.ctx.acceptWebSocket(server, [ip]);
    server.serializeAttachment({ key: crypto.randomUUID() });
    this.send(server, { t: 'state', live: this.room.live, chat: this.room.chat.map(this.pub) });
    this.flushSoon();
    return new Response(null, { status: 101, webSocket: client });
  }

  async webSocketMessage(ws, raw) {
    let m;
    try { m = JSON.parse(raw); } catch { return; }
    const run = m && Object.hasOwn(ACTIONS, m.t) && ACTIONS[m.t];
    if (!run) return;
    const me = ws.deserializeAttachment();
    if (HOST_ONLY.has(m.t) && !me.host) return this.send(ws, { t: 'error', op: m.t, code: 'forbidden' });
    try { await run.call(this, ws, m, me); } catch (error) {
      console.error(m.t, error.message);
      this.send(ws, { t: 'error', op: m.t, code: 'failed' });
    }
  }

  async webSocketClose(ws) {
    const live = this.room.live, me = ws.deserializeAttachment();
    try { ws.close(); } catch {}
    this.flushSoon();
    if (!live || me.pub !== live.id) return;
    // Se cayó quien transmite: los comentarios quedan una hora por si vuelve.
    this.room.live = null;
    await this.save();
    await this.ctx.storage.setAlarm(Date.now() + FORGET_MS);
    this.all({ t: 'live', live: null });
  }
  webSocketError(ws) { return this.webSocketClose(ws); }

  async alarm() { if (!this.room.live) await this.reset(); }

  async reset() {
    this.room = { live: null, chat: [], muted: [] };
    await this.save();
    this.all({ t: 'state', live: null, chat: [] });
  }

  save() { return this.ctx.storage.put('room', this.room); }
  pub({ id, name, text, host }) { return { id, name, text, host }; } // el uid no sale del servidor
  set(ws, patch) { ws.serializeAttachment({ ...ws.deserializeAttachment(), ...patch }); }
  send(ws, data) { try { ws.send(JSON.stringify(data)); } catch {} }
  all(data) { for (const ws of this.ctx.getWebSockets()) this.send(ws, data); }

  tooFast(key, ms) {
    const now = Date.now();
    if (now - (this.last.get(key) || 0) < ms) return true;
    this.last.set(key, now);
    return false;
  }

  // Reacciones y número de personas salen juntos en un solo mensaje, no uno por cada toque.
  flushSoon() {
    this.timer ??= setTimeout(() => {
      this.timer = null;
      const counts = this.counts; this.counts = {};
      this.all({ t: 'pulse', n: this.ctx.getWebSockets().filter(ws => ws.readyState === 1).length, counts });
    }, 300);
  }

  async sfu(path, body, method = 'POST') {
    const res = await fetch(`${this.env.SFU_API}/apps/${this.env.SFU_APP_ID}/sessions/${path}`, {
      method,
      headers: { Authorization: 'Bearer ' + this.env.SFU_APP_SECRET, ...(body && { 'Content-Type': 'application/json' }) },
      body: body && JSON.stringify(body)
    });
    const data = await res.json().catch(() => ({}));
    const bad = [data, ...(data.tracks || [])].find(x => x.errorCode);
    if (!res.ok || bad) throw new Error(`sfu ${res.status} ${bad ? bad.errorCode + ' ' + bad.errorDescription : ''}`);
    return data;
  }
}

const HOST_ONLY = new Set(['publish', 'live', 'end', 'mute']);

const ACTIONS = {
  async auth(ws, m, me) {
    if (this.tooFast('auth' + me.key, 1000)) return;
    const res = await fetch(this.env.AUTH_URL, { headers: { Authorization: 'Bearer ' + clean(m.token, 4000) } });
    const user = res.ok ? (await res.json()).user : null;
    const who = user ? { uid: user.id, name: clean(fixUtf8(String(user.name)), 40) || 'Estudiante', host: user.isAdmin === true } : { uid: null, name: null, host: false };
    this.set(ws, who);
    this.send(ws, { t: 'me', name: who.name, host: who.host });
  },

  async publish(ws, m) {
    const tracks = (Array.isArray(m.tracks) ? m.tracks : []).filter(t => t.name === 'audio' || t.name === 'video').slice(0, 2);
    const { sessionId } = await this.sfu('new');
    const r = await this.sfu(sessionId + '/tracks/new', {
      sessionDescription: { type: 'offer', sdp: String(m.sdp) },
      tracks: tracks.map(t => ({ location: 'local', mid: String(t.mid), trackName: t.name }))
    });
    this.set(ws, { pub: sessionId });
    this.send(ws, { t: 'answer', id: sessionId, sdp: r.sessionDescription.sdp });
  },

  // Llega cuando la cámara ya está conectada: recién ahí se avisa a la sala.
  async live(ws, m, me) {
    if (!me.pub) return;
    this.room.live = { id: me.pub };
    await this.save();
    await this.ctx.storage.deleteAlarm();
    this.all({ t: 'live', live: this.room.live });
  },

  end() { return this.reset(); },

  async watch(ws, m, me) {
    const live = this.room.live;
    if (!live || this.tooFast('watch' + me.key, 1000)) return this.send(ws, { t: 'error', op: 'watch', code: 'wait' });
    const { sessionId } = await this.sfu('new');
    const r = await this.sfu(sessionId + '/tracks/new', {
      tracks: [
        { location: 'remote', sessionId: live.id, trackName: 'audio' },
        // "a" es la calidad alta y "b" la baja: Cloudflare baja sola a quien tiene mala señal.
        { location: 'remote', sessionId: live.id, trackName: 'video', simulcast: { preferredRid: 'a', priorityOrdering: 'asciibetical', ridNotAvailable: 'asciibetical' } }
      ]
    });
    this.set(ws, { sub: sessionId });
    this.send(ws, { t: 'offer', id: live.id, sdp: r.sessionDescription.sdp });
  },

  async answer(ws, m, me) {
    if (me.sub) await this.sfu(me.sub + '/renegotiate', { sessionDescription: { type: 'answer', sdp: String(m.sdp) } }, 'PUT');
  },

  async say(ws, m, me) {
    const text = clean(m.text, 300);
    const code = !me.uid ? 'login' : !this.room.live ? 'closed' : this.room.muted.includes(me.uid) ? 'muted' : null;
    if (code) return this.send(ws, { t: 'error', op: 'say', code });
    if (!text) return;
    if (this.tooFast('say' + me.uid, 1000)) return this.send(ws, { t: 'error', op: 'say', code: 'wait' });
    const item = { id: crypto.randomUUID(), uid: me.uid, name: me.name, text, host: me.host };
    this.room.chat = [...this.room.chat, item].slice(-MAX_CHAT);
    await this.save();
    this.all({ t: 'msg', msg: this.pub(item) });
  },

  react(ws, m, me) {
    if (!this.room.live || !REACTIONS.includes(m.e) || this.tooFast('react' + me.key, 200)) return;
    this.counts[m.e] = (this.counts[m.e] || 0) + 1;
    this.flushSoon();
  },

  // Quita todos los comentarios de esa persona y no la deja comentar hasta que termine la reunión.
  async mute(ws, m) {
    const target = this.room.chat.find(c => c.id === m.id);
    if (!target || target.host) return;
    const ids = this.room.chat.filter(c => c.uid === target.uid).map(c => c.id);
    this.room.chat = this.room.chat.filter(c => c.uid !== target.uid);
    if (!this.room.muted.includes(target.uid)) this.room.muted.push(target.uid);
    await this.save();
    this.all({ t: 'gone', ids });
  }
};
