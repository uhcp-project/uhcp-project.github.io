/*
 * SPDX-FileCopyrightText: 2026 Universal Human Cognition Project (UHCP)
 * SPDX-License-Identifier: GPL-3.0-only
 * See LICENSES/GPL-3.0-only.txt for the full license text.
 */

const root = document.documentElement;
const openingFrame = document.querySelector(".opening-frame");
const scrollHint = document.querySelector(".scroll-hint");
const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)");

let pendingFrame = 0;

function easeBetween(value, start, end) {
  const position = Math.min(1, Math.max(0, (value - start) / (end - start)));
  return position * position * (3 - 2 * position);
}

function updateScrollEffects() {
  pendingFrame = 0;
  if (reducedMotion.matches) return;

  const progress = window.scrollY / Math.max(1, openingFrame.clientHeight);
  const departure = easeBetween(progress, 0.05, 0.78);
  const arrival = easeBetween(progress, 0.58, 1.08);

  root.style.setProperty("--logo-opacity", 1 - departure);
  root.style.setProperty("--logo-lift", `${-60 * departure}px`);
  root.style.setProperty("--logo-scale", 1 - 0.22 * departure);
  root.style.setProperty("--content-opacity", arrival);
  root.style.setProperty("--content-lift", `${28 * (1 - arrival)}px`);
  scrollHint?.toggleAttribute("data-faded", arrival === 1);
}

function scheduleUpdate() {
  if (!pendingFrame && !reducedMotion.matches) {
    pendingFrame = window.requestAnimationFrame(updateScrollEffects);
  }
}

root.classList.add("scroll-enhanced");
updateScrollEffects();
window.addEventListener("scroll", scheduleUpdate, { passive: true });
window.addEventListener("resize", scheduleUpdate);
window.addEventListener("pageshow", scheduleUpdate);
reducedMotion.addEventListener("change", scheduleUpdate);
