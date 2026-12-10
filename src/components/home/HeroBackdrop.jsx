'use client';
import { useEffect, useState } from 'react';
import Image from 'next/image';

// Photos 2 and 3 of the hero background. Photo 1 is rendered by Hero.jsx (server, priority).
// Nothing is rendered on the server or in the first paint. After the window load event and an
// idle moment, the two photos are mounted; the crossfade starts once both have loaded.
// Skipped entirely on Save-Data, 2g/slow-2g and prefers-reduced-motion.
const photos = [
  { src: '/hero-2-team.webp', cls: 'hero-fade--b object-[60%_center] lg:object-center' },
  { src: '/hero-3-doorstep.webp', cls: 'hero-fade--c object-[50%_center] lg:object-center' },
];

export default function HeroBackdrop() {
  const [mounted, setMounted] = useState(false);
  const [loaded, setLoaded] = useState(0);

  useEffect(() => {
    const conn = navigator.connection;
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    if (conn && (conn.saveData || /(^|-)2g$/.test(conn.effectiveType || ''))) return;

    let cancelled = false;
    let timer;
    let idle;
    const go = () => {
      const mount = () => { if (!cancelled) setMounted(true); };
      if ('requestIdleCallback' in window) idle = window.requestIdleCallback(mount, { timeout: 2000 });
      else timer = setTimeout(mount, 2000);
    };
    if (document.readyState === 'complete') go();
    else window.addEventListener('load', go, { once: true });

    return () => {
      cancelled = true;
      window.removeEventListener('load', go);
      clearTimeout(timer);
      if (idle && 'cancelIdleCallback' in window) window.cancelIdleCallback(idle);
    };
  }, []);

  if (!mounted) return null;
  const running = loaded >= photos.length;
  return (
    <>
      {photos.map((p) => (
        <Image key={p.src} src={p.src} alt="" fill quality={70} sizes="100vw" loading="eager"
          onLoad={() => setLoaded((n) => n + 1)}
          className={`object-cover hero-fade ${p.cls} ${running ? 'is-running' : ''}`} />
      ))}
    </>
  );
}
