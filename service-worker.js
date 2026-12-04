const versao = "__VERSAO__"
const arquivos = "__ARQUIVOS__"
const escopo = self.registration.scope
const prefixo = `jogo-da-memoria:${escopo}:`
const cacheAtual = prefixo + versao
const pagina = new URL('index.html', escopo).href

self.addEventListener('install', evento => {
    evento.waitUntil((async () => {
        const cache = await caches.open(cacheAtual)
        await cache.addAll(arquivos.map(arquivo => new Request(new URL(arquivo, escopo), { cache: 'reload' })))
        await self.skipWaiting()
    })())
})

self.addEventListener('activate', evento => {
    evento.waitUntil((async () => {
        const nomes = await caches.keys()
        await Promise.all(nomes
            .filter(nome => nome.startsWith(prefixo) && nome !== cacheAtual)
            .map(nome => caches.delete(nome)))
        await self.clients.claim()
    })())
})

self.addEventListener('fetch', evento => {
    const { request } = evento
    if (request.method !== 'GET' || !request.url.startsWith(escopo)) return

    evento.respondWith((async () => {
        const cache = await caches.open(cacheAtual)
        const url = new URL(request.url)
        const inicio = url.pathname === new URL(escopo).pathname || url.pathname === new URL(pagina).pathname
        const resposta = await cache.match(request.mode === 'navigate' && inicio ? pagina : request)
        return resposta || fetch(request)
    })())
})
