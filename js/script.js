// script.js

import { initTheme, attachThemeListener } from './modules/theme.js';
import { initLanguage, attachLanguageListener } from './modules/language.js';
import { loadComponent } from './modules/loader.js';

document.addEventListener('DOMContentLoaded', () => {
  loadComponent('#theme-lang-placeholder', 'components/theme-lang-buttons.html', () => {
    console.log('Przyciski załadowane – podpinam listenery');
    initTheme();
    attachThemeListener();
    
    initLanguage();
    attachLanguageListener();
  });

  loadComponent('#logo-placeholder', 'components/logo.html');
});

// Tymczasowy fix – podpinamy listenery ręcznie po 1 sekundzie
setTimeout(() => {
  const themeToggle = document.getElementById('theme-toggle');
  if (themeToggle) {
    themeToggle.addEventListener('click', () => {
      console.log('Kliknięto theme-toggle – działa!');
      const current = document.documentElement.getAttribute('data-theme') || 'dark';
      const next = current === 'dark' ? 'light' : 'dark';
      document.documentElement.setAttribute('data-theme', next);
      localStorage.setItem('theme', next);
      themeToggle.textContent = next === 'dark' ? '🌙' : '☀️';
    });
  }

  const langToggle = document.getElementById('lang-toggle');
  if (langToggle) {
    langToggle.addEventListener('click', () => {
      console.log('Kliknięto lang-toggle – działa!');
      const current = localStorage.getItem('lang') || 'pl';
      const next = current === 'pl' ? 'en' : 'pl';
      document.documentElement.lang = next;
      localStorage.setItem('lang', next);
      langToggle.textContent = next.toUpperCase();
    });
  }
}, 1000);