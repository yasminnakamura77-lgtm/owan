/* Owan · service worker: faz o app funcionar sem internet.
   Guarda o app, as fotos (800 e 1600) e os áudios na primeira visita.
   Quando mudar fotos ou áudios, aumente o número de VERSAO. */
const VERSAO = 'owan-v7';
const FONTES = 'owan-fontes-v1';
const BASE = self.registration.scope;
const NUCLEO = ['index.html'];
const EXTRAS = [
"manifest.webmanifest",
"icon-192.png",
"icon-512.png",
"icon-maskable-512.png",
"apple-touch-icon.png",
"favicon.svg",
"audio/l1-0.mp3",
"audio/l1-1.mp3",
"audio/l1-2.mp3",
"audio/l1-3.mp3",
"audio/l1-4.mp3",
"audio/l1-5.mp3",
"audio/l1-6.mp3",
"audio/l1-7.mp3",
"audio/l2-0.mp3",
"audio/l2-1.mp3",
"audio/l2-2.mp3",
"audio/l2-3.mp3",
"audio/l2-4.mp3",
"audio/l2-5.mp3",
"audio/l2-6.mp3",
"audio/l3-0.mp3",
"audio/l3-1.mp3",
"audio/l3-2.mp3",
"audio/l3-3.mp3",
"audio/l3-4.mp3",
"audio/l3-5.mp3",
"audio/l4-0.mp3",
"audio/l4-1.mp3",
"audio/l4-2.mp3",
"audio/l4-3.mp3",
"audio/l4-4.mp3",
"audio/l4-5.mp3",
"audio/l4-6.mp3",
"img/gyudon-800.jpg",
"img/gyudon-1600.jpg",
"img/gyoza-800.jpg",
"img/gyoza-1600.jpg",
"img/dango-800.jpg",
"img/dango-1600.jpg",
"img/yakitori-800.jpg",
"img/yakitori-1600.jpg",
"img/bento-800.jpg",
"img/bento-1600.jpg",
"img/onsen-800.jpg",
"img/onsen-1600.jpg",
"img/kimono-800.jpg",
"img/kimono-1600.jpg",
"img/takoyaki-800.jpg",
"img/takoyaki-1600.jpg",
"img/daifuku-800.jpg",
"img/daifuku-1600.jpg",
"img/dorayaki-800.jpg",
"img/dorayaki-1600.jpg",
"img/wagashi-800.jpg",
"img/wagashi-1600.jpg",
"img/yatai-800.jpg",
"img/yatai-1600.jpg",
"img/karaage-800.jpg",
"img/karaage-1600.jpg",
"img/curry-800.jpg",
"img/curry-1600.jpg",
"img/tonkatsu-800.jpg",
"img/tonkatsu-1600.jpg",
"img/katsudon-800.jpg",
"img/katsudon-1600.jpg",
"img/yakisoba-800.jpg",
"img/yakisoba-1600.jpg",
"img/misoshiru-800.jpg",
"img/misoshiru-1600.jpg",
"img/tamagoyaki-800.jpg",
"img/tamagoyaki-1600.jpg",
"img/teriyaki-800.jpg",
"img/teriyaki-1600.jpg",
"img/okonomiyaki-800.jpg",
"img/okonomiyaki-1600.jpg",
"img/shogayaki-800.jpg",
"img/shogayaki-1600.jpg",
"img/onigiri-800.jpg",
"img/onigiri-1600.jpg",
"img/hashi-800.jpg",
"img/hashi-1600.jpg",
"img/sakura-800.jpg",
"img/sakura-1600.jpg",
"img/jinja-800.jpg",
"img/jinja-1600.jpg",
"img/fuji-800.jpg",
"img/fuji-1600.jpg",
"img/matsuri-800.jpg",
"img/matsuri-1600.jpg",
"img/maneki-800.jpg",
"img/maneki-1600.jpg",
"img/washoku-800.jpg",
"img/washoku-1600.jpg",
"img/shogatsu-800.jpg",
"img/shogatsu-1600.jpg",
"img/tanabata-800.jpg",
"img/tanabata-1600.jpg",
"img/bonodori-800.jpg",
"img/bonodori-1600.jpg",
"img/kodomo-800.jpg",
"img/kodomo-1600.jpg",
"img/furin-800.jpg",
"img/furin-1600.jpg",
"img/origami-800.jpg",
"img/origami-1600.jpg",
"img/tsukimi-800.jpg",
"img/tsukimi-1600.jpg",
"img/dagashi-800.jpg",
"img/dagashi-1600.jpg",
"img/undokai-800.jpg",
"img/undokai-1600.jpg",
"img/hanabi-800.jpg",
"img/hanabi-1600.jpg",
"img/kotatsu-800.jpg",
"img/kotatsu-1600.jpg",
"img/nikujaga-800.jpg",
"img/nikujaga-1600.jpg",
"img/matcha-800.jpg",
"img/matcha-1600.jpg",
"img/mugicha-800.jpg",
"img/mugicha-1600.jpg",
"img/umejuice-800.jpg",
"img/umejuice-1600.jpg",
"img/omisoka-800.jpg",
"img/omisoka-1600.jpg",
"img/sento-800.jpg",
"img/sento-1600.jpg",
"img/hinamatsuri-800.jpg",
"img/hinamatsuri-1600.jpg",
"img/setsubun-800.jpg",
"img/setsubun-1600.jpg",
"img/shodo-800.jpg",
"img/shodo-1600.jpg",
"img/momiji-800.jpg",
"img/momiji-1600.jpg",
"img/bonsai-800.jpg",
"img/bonsai-1600.jpg",
"img/furoshiki-800.jpg",
"img/furoshiki-1600.jpg",
"img/sukiyaki-800.jpg",
"img/sukiyaki-1600.jpg",
"img/oyakodon-800.jpg",
"img/oyakodon-1600.jpg",
"img/kitsune-800.jpg",
"img/kitsune-1600.jpg",
"img/zarusoba-800.jpg",
"img/zarusoba-1600.jpg",
"img/chawanmushi-800.jpg",
"img/chawanmushi-1600.jpg",
"img/tonjiru-800.jpg",
"img/tonjiru-1600.jpg",
"img/omurice-800.jpg",
"img/omurice-1600.jpg",
"img/purin-800.jpg",
"img/purin-1600.jpg",
"img/ochazuke-800.jpg",
"img/ochazuke-1600.jpg",
"img/amazake-800.jpg",
"img/amazake-1600.jpg",
"img/kamishibai-800.jpg",
"img/kamishibai-1600.jpg",
"img/kotoba-800.jpg",
"img/kotoba-1600.jpg"
];

self.addEventListener('install', e => {
  e.waitUntil((async () => {
    const c = await caches.open(VERSAO);
    await c.addAll(NUCLEO.map(u => new Request(u, { cache: 'reload' })));
    await Promise.allSettled(EXTRAS.map(u => c.add(u)));
    self.skipWaiting();
  })());
});

self.addEventListener('activate', e => {
  e.waitUntil((async () => {
    const nomes = await caches.keys();
    await Promise.all(nomes.filter(n => n !== VERSAO && n !== FONTES).map(n => caches.delete(n)));
    await self.clients.claim();
  })());
});

// O Safari só toca áudio vindo do cache se a resposta aceitar "Range" (206).
async function comRange(req, resp) {
  const r = req.headers.get('range');
  if (!r || !resp || resp.status !== 200) return resp;
  const m = /bytes=(\d*)-(\d*)/.exec(r);
  if (!m) return resp;
  const buf = await resp.arrayBuffer();
  const ini = m[1] ? parseInt(m[1], 10) : 0;
  const fim = m[2] ? Math.min(parseInt(m[2], 10), buf.byteLength - 1) : buf.byteLength - 1;
  return new Response(buf.slice(ini, fim + 1), {
    status: 206,
    statusText: 'Partial Content',
    headers: {
      'Content-Type': resp.headers.get('Content-Type') || 'audio/mpeg',
      'Content-Range': 'bytes ' + ini + '-' + fim + '/' + buf.byteLength,
      'Content-Length': String(fim - ini + 1)
    }
  });
}

self.addEventListener('fetch', e => {
  const req = e.request;
  if (req.method !== 'GET') return;
  const url = new URL(req.url);

  // fontes do Google: guarda na primeira vez e atualiza em segundo plano
  if (url.hostname === 'fonts.googleapis.com' || url.hostname === 'fonts.gstatic.com') {
    e.respondWith((async () => {
      const c = await caches.open(FONTES);
      const guardada = await c.match(req);
      const rede = fetch(req).then(r => { if (r && (r.ok || r.type === 'opaque')) c.put(req, r.clone()); return r; }).catch(() => null);
      return guardada || (await rede) || Response.error();
    })());
    return;
  }

  if (url.origin !== location.origin) return;

  // a página: tenta a rede primeiro (para pegar versões novas) e cai no cache se estiver sem internet
  if (req.mode === 'navigate') {
    e.respondWith((async () => {
      try {
        const r = await fetch(req);
        if (r && r.ok) { const c = await caches.open(VERSAO); c.put(new URL('index.html', BASE).href, r.clone()); }
        return r;
      } catch (err) {
        const c = await caches.open(VERSAO);
        return (await c.match(new URL('index.html', BASE).href)) || Response.error();
      }
    })());
    return;
  }

  // fotos, áudios e o resto: cache primeiro; o que ainda não estiver guardado é guardado ao ser usado
  e.respondWith((async () => {
    const c = await caches.open(VERSAO);
    const guardada = await c.match(req.url, { ignoreSearch: true });
    if (guardada) return comRange(req, guardada);
    try {
      const r = await fetch(req);
      if (r && r.ok && r.status === 200) c.put(req.url, r.clone());
      return r;
    } catch (err) {
      return Response.error();
    }
  })());
});
