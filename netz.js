/* Ersatzweg für den Mehrspieler, falls sich zwei Geräte nicht direkt verbinden können (WebRTC blockiert).
   Die Daten laufen dann verschlüsselt über einen öffentlichen MQTT Dienst per WebSocket.
   Eigener Dienst: index.html?broker=wss://meinserver.ch:8084/mqtt */
{
const Q = new URLSearchParams(location.search);
const BROKERS = Q.get('broker') ? [Q.get('broker')] : ['wss://broker.emqx.io:8084/mqtt', 'wss://broker.hivemq.com:8884/mqtt', 'wss://public.cloud.shiftr.io/'], LOGIN = { 'wss://public.cloud.shiftr.io/': ['public', 'public'] };
const enc = new TextEncoder(), dec = new TextDecoder(), rid = () => Math.random().toString(36).slice(2, 12);
const sha = async s => new Uint8Array(await crypto.subtle.digest('SHA-256', enc.encode(s)));

// Kleiner MQTT 3.1.1 Client, nur das Nötige: verbinden, abonnieren, senden (QoS 0)
class Mqtt {
  constructor(url, topics, onMsg, onUp) { Object.assign(this, { url, topics, onMsg, onUp, up: false, dead: false, tries: 0 }); this.start(); }
  start() {
    if (this.dead) return;
    let ws; try { ws = this.ws = new WebSocket(this.url, 'mqtt'); } catch (e) { return; }
    ws.binaryType = 'arraybuffer'; let buf = new Uint8Array(0);
    ws.onopen = () => (this.log = 'Leitung offen, aber keine Antwort', this.pkt(0x10, [...this.str('MQTT'), 4, LOGIN[this.url] ? 0xC2 : 2, 0, 40, ...this.str('rr' + rid()), ...(LOGIN[this.url] || []).flatMap(x => this.str(x))]));
    ws.onmessage = e => {
      const a = new Uint8Array(e.data), n = new Uint8Array(buf.length + a.length); n.set(buf); n.set(a, buf.length); buf = n;
      for (;;) {
        let len = 0, i = 1, m = 1, b;
        do { if (i >= buf.length) return; b = buf[i++]; len += (b & 127) * m; m *= 128; } while (b & 128);
        if (buf.length < i + len) return;
        const type = buf[0] >> 4, body = buf.slice(i, i + len), qos = (buf[0] >> 1) & 3; buf = buf.slice(i + len);
        if (type === 2 && body[1]) this.log = 'abgelehnt ' + body[1];
        if (type === 2 && body[1] === 0) { this.topics.forEach((t, k) => this.pkt(0x82, [0, k + 1, ...this.str(t), 0])); }
        else if (type === 9 && !this.up) { this.up = true; this.tries = 0; this.onUp && this.onUp(this); }
        else if (type === 3) { const tl = body[0] * 256 + body[1]; this.onMsg(dec.decode(body.slice(2, 2 + tl)), body.slice(2 + tl + (qos ? 2 : 0)), this); }
      }
    };
    ws.onclose = e => { this.up = false; this.log = 'Leitung geschlossen, Code ' + e.code + (this.log ? ', ' + this.log.slice(0, 14) : ''); if (!this.dead && this.tries++ < 40) setTimeout(() => this.start(), 1500); };
    clearInterval(this.beat); this.beat = setInterval(() => this.pkt(0xC0, []), 20000);
  }
  str(s) { const b = enc.encode(s); return [b.length >> 8, b.length & 255, ...b]; }
  pkt(head, body) {
    if (!this.ws || this.ws.readyState !== 1) return;
    const l = []; let n = body.length; do { let b = n % 128; n = n / 128 | 0; if (n) b |= 128; l.push(b); } while (n);
    const o = new Uint8Array(1 + l.length + body.length); o[0] = head; o.set(l, 1); o.set(body, 1 + l.length); this.ws.send(o);
  }
  pub(topic, bytes) { const t = this.str(topic), b = new Uint8Array(t.length + bytes.length); b.set(t); b.set(bytes, t.length); this.pkt(0x30, b); }
  stop() { this.dead = true; clearInterval(this.beat); try { this.ws.close(); } catch (e) {} }
}

const setup = async code => { const t = await sha('rueebli-raum-' + code), k = await sha('rueebli-key-' + code);
  return { base: 'rueeblirally/' + [...t.slice(0, 10)].map(x => x.toString(16).padStart(2, '0')).join('') + '/', key: await crypto.subtle.importKey('raw', k, 'AES-GCM', false, ['encrypt', 'decrypt']) }; };
const lock = async (key, o) => { const iv = crypto.getRandomValues(new Uint8Array(12)), c = new Uint8Array(await crypto.subtle.encrypt({ name: 'AES-GCM', iv }, key, enc.encode(JSON.stringify(o)))), r = new Uint8Array(12 + c.length); r.set(iv); r.set(c, 12); return r; };
const open = async (key, b) => JSON.parse(dec.decode(await crypto.subtle.decrypt({ name: 'AES-GCM', iv: b.slice(0, 12) }, key, b.slice(12))));

// Verhält sich wie eine PeerJS Verbindung. Sammelt Nachrichten und schickt höchstens 20 Pakete pro Sekunde
class Conn {
  constructor(out) { this.out = out; this.open = true; this.q = []; this.h = {}; this.relay = true; this.t = setInterval(() => this.flush(), 50); }
  on(e, f) { this.h[e] = f; }
  send(m) { if (!this.open) return; if (m.s) this.q = this.q.filter(x => !x.s || x.s[0]?.[0] !== m.s[0]?.[0]); this.q.push(m); }
  flush() { if (this.q.length) { const q = this.q; this.q = []; this.out({ m: q }); } }
  got(list) { for (const m of list) this.h.data && this.h.data(m); }
  close() { this.flush(); this.open = false; clearInterval(this.t); }
}

window.Netz = {
  BROKERS,
  // Für den Verbindungstest: schickt eine Nachricht über genau einen Dienst an sich selbst
  ping(url, done) { const t = 'rueeblirally/test/' + rid(), a = performance.now(); let b = 0; const m = new Mqtt(url, [t], () => { if (m.dead) return; m.stop(); done(true, Math.round(performance.now() - b) + ' ms, verbunden nach ' + Math.round(b - a) + ' ms'); }, x => { b = performance.now(); x.pub(t, enc.encode('x')); }); setTimeout(() => { if (!m.dead) { m.stop(); done(false, m.log || 'keine Antwort'); } }, 12000); },
  host(code, onConn, onUp) {
    const list = {}, mq = []; let off = false, chain = Promise.resolve();
    setup(code).then(({ base, key }) => { if (off) return;
      for (const url of BROKERS) mq.push(new Mqtt(url, [base + 'h'], (t, b, self) => { chain = chain.then(async () => { let o; try { o = await open(key, b); } catch (e) { return; } if (off || !/^[a-z0-9]{4,14}$/.test(o.c)) return;
        let e = list[o.c];
        if (o.k === 'knock') { if (!e && Object.keys(list).length < 12) { let ch = Promise.resolve(); const c = new Conn(x => { ch = ch.then(async () => self.pub(base + 'c/' + o.c, await lock(key, x))); }); e = list[o.c] = { c, mq: self }; onConn(o.c, c); }
          if (e && e.mq === self) self.pub(base + 'c/' + o.c, await lock(key, { k: 'ok' })); }
        else if (e && Array.isArray(o.m)) e.c.got(o.m); }); }, onUp)); });
    return { stop() { setTimeout(() => { off = true; mq.forEach(m => m.stop()); for (const i in list) list[i].c.close(); }, 250); } };
  },
  join(code, onOpen) {
    const id = rid(), mq = []; let off = false, conn = null, chain = Promise.resolve(), knock;
    setup(code).then(({ base, key }) => { if (off) return;
      const hit = async m => m.up && m.pub(base + 'h', await lock(key, { c: id, k: 'knock' }));
      for (const url of BROKERS) mq.push(new Mqtt(url, [base + 'c/' + id], (t, b, self) => { chain = chain.then(async () => { let o; try { o = await open(key, b); } catch (e) { return; } if (off) return;
        if (o.k === 'ok' && !conn) { clearInterval(knock); mq.forEach(m => m !== self && m.stop()); let ch = Promise.resolve(); conn = new Conn(x => { ch = ch.then(async () => self.pub(base + 'h', await lock(key, { c: id, ...x }))); }); conn.id = id; onOpen(conn); }
        else if (conn && Array.isArray(o.m)) conn.got(o.m); }); }, hit));
      knock = setInterval(() => mq.forEach(hit), 1500); });
    return { stop() { clearInterval(knock); if (conn) conn.close(); setTimeout(() => { off = true; mq.forEach(m => m.stop()); }, 250); } };
  }
};
}
