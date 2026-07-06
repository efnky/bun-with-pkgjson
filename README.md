# bun-with-pkgjson 🔴

Bölüm 1 — Tespit senaryoları. **Dockerfile YOK.**

Gerçek dünya Bun projesi: kökte **`bun.lockb` (binary) + `package.json`**. komuta tespit sırası
`package.json`'ı çok önce gördüğünden **Node misdetect** bekleniyor → Paketo Node buildpack'i
`bun.lockb`'yi desteklemez → `npm install`'a düşer (non-deterministic) → **DZNODE002 WARNING**.
Ana test — GAP doğrula.

- Dil/Framework: Bun (Bun.serve) — komuta "Node" sanacak
- Bağımlılık: yok (sadece Bun runtime); lockfile: **bun.lockb**
- Mimari: Monolit · Build: Dockerfile yok (komuta davranışı gözlemlenecek) · Port: 3000 (PORT env)
