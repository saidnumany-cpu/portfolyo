// voidbysaid — Liquid Glass köprüsü
//
// Site düz HTML olduğu için kütüphanenin React bileşenleri doğrudan kullanılamıyor.
// Bu dosya, HTML'de `data-glass` ile işaretlenen her öğeye kütüphanenin GlassLayer'ını
// (React portal ile) yerleştirir. Motor, gölgelendirici ve yaylar kütüphanenin kendisi;
// src/engine.ts, src/dom-snapshot.ts ve src/glass-layer.tsx olduğu gibi kopyalandı.
// Kaynak: https://github.com/bilalgursen/liquid-glass (MIT, Bilal Abdullah Gürşen)
//
// Kullanım (HTML):
//   <a class="pill" data-glass href="…">…</a>                 şeffaf cam (varsayılan)
//   <button class="chip" data-glass="tinted">…</button>         rengini kendi CSS arka planından alan cam
//   data-glass-tint="0.4"   şeffaf camın örtüsü (0–1)
//   data-glass-blur="3"     arkasını buzlama (px)
//   data-glass-pull="false" basılı tutup çekince peşinden gelmesin
//   data-glass-swell="false" üzerine gelince şişmesin (kart gibi)
//
// WebGL2 yoksa ya da script yüklenmezse öğeler kendi CSS görünümünde kalır.

import { createPortal } from 'react-dom'
import { createRoot } from 'react-dom/client'
import { useEffect, useState } from 'react'

import { GlassLayer, type GlassMaterial } from './glass-layer'

type Host = {
  el: HTMLElement
  material: GlassMaterial
  tint?: number
  blur?: number
  pull: boolean
  swell: boolean
}

const num = (v: string | undefined) => (v == null || v === '' || Number.isNaN(Number(v)) ? undefined : Number(v))

function readHosts(): Host[] {
  return Array.from(document.querySelectorAll<HTMLElement>('[data-glass]')).map((el) => {
    el.setAttribute('data-glass-host', '')
    const d = el.dataset
    return {
      el,
      material: d.glass === 'tinted' ? 'tinted' : 'clear',
      tint: num(d.glassTint),
      blur: num(d.glassBlur),
      pull: d.glassPull !== 'false',
      swell: d.glassSwell !== 'false',
    }
  })
}

function hasWebGL2() {
  try {
    return !!document.createElement('canvas').getContext('webgl2')
  } catch {
    return false
  }
}

function Glasses({ hosts }: { hosts: Host[] }) {
  // Tema değişince (açık/koyu) cam, sayfanın yeni rengini baştan okusun.
  const [theme, setTheme] = useState(document.documentElement.dataset.theme ?? '')
  useEffect(() => {
    const watch = new MutationObserver(() => setTheme(document.documentElement.dataset.theme ?? ''))
    watch.observe(document.documentElement, { attributes: true, attributeFilter: ['data-theme'] })
    return () => watch.disconnect()
  }, [])
  return (
    <>
      {hosts.map((h, i) =>
        createPortal(
          <GlassLayer key={theme} material={h.material} tint={h.tint} blur={h.blur} pull={h.pull} swell={h.swell} />,
          h.el,
          `glass-${i}`,
        ),
      )}
    </>
  )
}

function start() {
  if (!hasWebGL2()) return
  const hosts = readHosts()
  if (!hosts.length) return
  document.documentElement.classList.add('has-glass')
  const mount = document.createElement('div')
  mount.hidden = true
  document.body.appendChild(mount)
  createRoot(mount).render(<Glasses hosts={hosts} />)
}

if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', start, { once: true })
else start()
