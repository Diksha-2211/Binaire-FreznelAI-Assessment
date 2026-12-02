import { gsap } from 'gsap';
import { prefersReducedMotion } from './dom';

// Screen-to-screen transitions. Reduced motion gets a quick cross-fade instead of movement.
export const Transitions = {
  async leave(el: HTMLElement): Promise<void> {
    if (prefersReducedMotion()) {
      await gsap.to(el, { opacity: 0, duration: 0.12 });
      return;
    }
    const card = el.querySelector('.auth-card');
    if (card) {
      await gsap.to(card, { opacity: 0, y: -12, scale: 0.98, duration: 0.25, ease: 'power2.in' });
      return;
    }
    await gsap.to(el, { opacity: 0, duration: 0.2, ease: 'power1.in' });
  },

  enterAuth(el: HTMLElement): void {
    const card = el.querySelector('.auth-card');
    if (!card) return;
    if (prefersReducedMotion()) {
      gsap.from(el, { opacity: 0, duration: 0.15 });
      return;
    }
    const tl = gsap.timeline({ defaults: { ease: 'power3.out' } });
    tl.from(card, { opacity: 0, y: 24, scale: 0.97, duration: 0.55 })
      .from(el.querySelector('.auth-art img'), { scale: 1.15, duration: 1.2, ease: 'power2.out' }, 0)
      .from(el.querySelectorAll('.auth-body > *'), { opacity: 0, y: 10, stagger: 0.05, duration: 0.4 }, 0.15);
  },

  enterEditor(el: HTMLElement): void {
    if (prefersReducedMotion()) {
      gsap.from(el, { opacity: 0, duration: 0.15 });
      return;
    }
    const tl = gsap.timeline({ defaults: { ease: 'power3.out', duration: 0.5 } });
    tl.from(el.querySelector('.titlebar'), { y: -38, opacity: 0 })
      .from(el.querySelector('.rail-left'), { x: -42, opacity: 0 }, 0.08)
      .from(el.querySelector('.rail-right'), { x: 42, opacity: 0 }, 0.08)
      .from(el.querySelector('.panel'), { x: 40, opacity: 0 }, 0.14)
      .from(el.querySelectorAll('.panel-section'), { opacity: 0, y: 8, stagger: 0.06, duration: 0.35 }, 0.25)
      .from(el.querySelector('.frame'), { opacity: 0, scale: 0.96, duration: 0.6 }, 0.2)
      .from(el.querySelector('.handle'), { opacity: 0, y: 6 }, 0.4);
  },
};
