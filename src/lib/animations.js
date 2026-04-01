import gsap from 'gsap';

export const fadeIn = (target) => gsap.fromTo(target, { autoAlpha: 0 }, { autoAlpha: 1, duration: 0.8 });
