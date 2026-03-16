// loader.js – odpowiedzialny tylko za ładowanie komponentów HTML

/**
 * Ładuje plik HTML z komponentem i wstawia go do wybranego elementu.
 * @param {string} selector – selektor CSS elementu, do którego wstawiamy HTML
 * @param {string} url – ścieżka do pliku HTML (np. 'components/logo.html')
 */
export function loadComponent(selector, url) {
    fetch(url)
      .then(response => {
        if (!response.ok) {
          throw new Error(`Nie udało się załadować komponentu: ${url} (status: ${response.status})`);
        }
        return response.text();
      })
      .then(html => {
        const target = document.querySelector(selector);
        if (target) {
          target.innerHTML = html;
        } else {
          console.warn(`Nie znaleziono elementu o selektorze: ${selector}`);
        }
      })
      .catch(err => {
        console.error(`Błąd podczas ładowania komponentu ${url}:`, err);
      });
  }
  
  /**
   * Ładuje wiele komponentów naraz.
   * Przykład użycia:
   * loadMultipleComponents([
   *   { selector: '#logo-placeholder', url: 'components/logo.html' },
   *   { selector: '#theme-lang-placeholder', url: 'components/theme-lang-buttons.html' }
   * ]);
   */
  export function loadMultipleComponents(components) {
    components.forEach(({ selector, url }) => {
      loadComponent(selector, url);
    });
  }