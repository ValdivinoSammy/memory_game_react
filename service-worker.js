const versao = "__VERSAO__"
const arquivos = "__ARQUIVOS__"
const escopo = self.registration.scope
const prefixo = `jogo-da-memoria:${escopo}:`
const cacheAtual = prefixo + versao
const pagina = new URL('index.html', escopo).href
const caminhosDeEntrada = [new URL(escopo).pathname, new URL(pagina).pathname]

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
        if (request.mode === 'navigate' && caminhosDeEntrada.includes(new URL(request.url).pathname)) {
            try {
                const resposta = await fetch(request, { cache: 'no-cache' })
                if (resposta.ok) return resposta
                return (await cache.match(pagina)) || resposta
            } catch {
                return (await cache.match(pagina)) || Response.error()
            }
        }

        const resposta = await cache.match(request)
        return resposta || fetch(request)
    })())
})
