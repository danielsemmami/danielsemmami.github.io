// Chi ha ancora sul dispositivo la copia di quando l'app stava qui passa da solo all'indirizzo nuovo.
self.addEventListener('install', () => self.skipWaiting())
self.addEventListener('activate', (e) => {
  e.waitUntil(
    (async () => {
      for (const k of await caches.keys()) if (k.startsWith('asd-lab-')) await caches.delete(k)
      await self.clients.claim()
      // la pagina si riapre com'era: senza più copia la dà il sito, che rimanda all'app nuova tenendo il punto esatto
      const aperte = await self.clients.matchAll({ type: 'window' })
      await self.registration.unregister()
      for (const c of aperte) await c.navigate(c.url).catch(() => {})
    })(),
  )
})
