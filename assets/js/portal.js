"use strict";
(() => {
  const header = document.querySelector(".header");
  const button = document.querySelector(".toggle");
  const nav = document.querySelector(".nav");
  if (header && button && nav) {
    header.classList.add("enhanced");
    const mobile = window.matchMedia("(max-width: 960px)");
    function setOpen(open, returnFocus = false) {
      header.classList.toggle("open", open);
      button.setAttribute("aria-expanded", String(open));
      button.setAttribute("aria-label", open ? "Cerrar menú" : "Abrir menú");
      if (returnFocus) button.focus();
    }
    button.addEventListener("click", () => setOpen(!header.classList.contains("open")));
    nav.addEventListener("click", event => {
      const link = event.target.closest("a");
      if (!link) return;
      const url = new URL(link.href, location.href);
      if (url.pathname === location.pathname && url.hash) {
        const target = document.getElementById(decodeURIComponent(url.hash.slice(1)));
        if (target) {
          if (!target.hasAttribute("tabindex")) target.setAttribute("tabindex", "-1");
          target.focus({ preventScroll: true });
        }
      }
      setOpen(false);
    });
    document.addEventListener("keydown", event => {
      if (event.key === "Escape" && header.classList.contains("open")) setOpen(false, true);
    });
    document.addEventListener("click", event => {
      if (!header.contains(event.target)) setOpen(false);
    });
    header.addEventListener("focusout", () => {
      window.setTimeout(() => {
        if (!header.contains(document.activeElement)) setOpen(false);
      }, 0);
    });
    mobile.addEventListener("change", () => setOpen(false));
  }
  const days = { Sun: 0, Mon: 1, Tue: 2, Wed: 3, Thu: 4, Fri: 5, Sat: 6 };
  const day = new Intl.DateTimeFormat("en-US", { weekday: "short", timeZone: "Europe/Madrid" }).format(new Date());
  document.querySelectorAll('.horario tr[data-dia="' + days[day] + '"]').forEach(row => row.classList.add("hoy"));
})();
