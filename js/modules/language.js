export function setLanguage(lang) {
    document.documentElement.lang = lang;
    localStorage.setItem("lang", lang);
    
    const toggle = document.getElementById("lang-toggle");
    if (toggle) {
      toggle.textContent = lang.toUpperCase();
    }
  }
  
  export function initLanguage() {
    const savedLang = localStorage.getItem("lang") || "pl";
    setLanguage(savedLang);
  }
  
  export function attachLanguageListener() {
    const toggle = document.getElementById("lang-toggle");
    if (toggle) {
      toggle.addEventListener("click", () => {
        const current = localStorage.getItem("lang") || "pl";
        const next = current === "pl" ? "en" : "pl";
        setLanguage(next);
      });
    } else {
      console.warn("Nie znaleziono #lang-toggle przy podpinaniu listenera");
    }
  }