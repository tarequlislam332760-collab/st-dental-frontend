import { useEffect } from 'react';
import { useLocation } from 'react-router-dom';

// স্ক্রল করলে সেকশনের জিনিসগুলো দুই পাশ থেকে মাঝখানে আসে।
// - পাবলিক পেজে চলে, অ্যাডমিন প্যানেলে নয়
// - framer-motion দিয়ে আগে থেকেই নড়ছে এমন এলিমেন্ট ছোঁয়া হয় না
// - নড়াচড়া শেষ হলে নিজের ক্লাস সরিয়ে নেয়, তাই হোভার ইফেক্ট ঠিক থাকে

const SIDE = ['left', 'up', 'right'];
const hasMotionStyle = (el) => /opacity|transform/.test(el.getAttribute('style') || '');

export default function ScrollReveal() {
  const { pathname } = useLocation();

  useEffect(() => {
    if (pathname.startsWith('/st-admin-secure')) return undefined;
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return undefined;

    const reveal = (el) => {
      el.classList.add('st-in');
      setTimeout(() => {
        el.classList.remove('st-rv', 'st-rv-left', 'st-rv-right', 'st-rv-up', 'st-in');
        el.style.transitionDelay = '';
        if (!el.getAttribute('style')) el.removeAttribute('style');
      }, 1300);
    };

    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            io.unobserve(entry.target);
            reveal(entry.target);
          }
        });
      },
      { threshold: 0.1, rootMargin: '0px 0px -6% 0px' }
    );

    const mark = (el, dir, delay) => {
      if (!el || el.dataset.stRv || hasMotionStyle(el)) return;
      el.dataset.stRv = '1';
      el.classList.add('st-rv', `st-rv-${dir}`);
      el.style.transitionDelay = `${delay}ms`;
      io.observe(el);
    };

    const scan = () => {
      document.querySelectorAll('.st-page section').forEach((section) => {
        const root = section.querySelector('[class*="max-w-"]') || section;
        Array.from(root.children).forEach((block) => {
          const cls = String(block.className || '');
          const kids = Array.from(block.children);
          const isGrid = /\bgrid\b/.test(cls);
          const isRow = /\bflex\b/.test(cls) && (/(md|lg|xl):flex-row/.test(cls) || !/\bflex-col\b/.test(cls));
          const sideBySide = kids.length >= 2 && (isGrid || (isRow && kids.length <= 4));

          if (sideBySide) {
            kids.forEach((kid, i) => {
              const dir = kids.length === 2 ? (i === 0 ? 'left' : 'right') : SIDE[i % 3];
              mark(kid, dir, (i % 3) * 100);
            });
          } else {
            mark(block, 'up', 0);
          }
        });
      });
    };

    let timer;
    const mo = new MutationObserver(() => {
      clearTimeout(timer);
      timer = setTimeout(scan, 120);
    });
    mo.observe(document.querySelector('.st-page') || document.body, { childList: true, subtree: true });
    scan();

    return () => {
      clearTimeout(timer);
      mo.disconnect();
      io.disconnect();
    };
  }, [pathname]);

  return null;
}
