import { useEffect } from 'react';

export default function ClickRipple() {
  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    const onClick = (e) => {
      const size = 120;
      const el = document.createElement('span');
      el.className = 'st-ripple';
      el.style.width = size + 'px';
      el.style.height = size + 'px';
      el.style.left = e.clientX - size / 2 + 'px';
      el.style.top = e.clientY - size / 2 + 'px';
      document.body.appendChild(el);
      setTimeout(() => el.remove(), 700);
    };
    window.addEventListener('click', onClick);
    return () => window.removeEventListener('click', onClick);
  }, []);
  return null;
}
