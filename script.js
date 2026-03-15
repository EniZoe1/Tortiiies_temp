// === Theme Toggle ===
const themeToggle = document.getElementById("theme-toggle");
const htmlElement = document.documentElement;

function setTheme(theme) {
	htmlElement.setAttribute("data-theme", theme);
	localStorage.setItem("theme", theme);
	themeToggle.textContent = theme === "dark" ? "🌙" : "☀️";
}

function initTheme() {
	const savedTheme = localStorage.getItem("theme");
	const prefersDark = window.matchMedia("(prefers-color-scheme: dark)").matches;

	if (savedTheme) {
		setTheme(savedTheme);
	} else {
		setTheme(prefersDark ? "dark" : "light");
	}
}

themeToggle.addEventListener("click", () => {
	const current = htmlElement.getAttribute("data-theme") || "dark";
	const next = current === "dark" ? "light" : "dark";
	setTheme(next);
});

// === Language Toggle (na razie tylko zmienia tekst na przycisku) ===
const langToggle = document.getElementById("lang-toggle");

function setLanguage(lang) {
	document.documentElement.lang = lang;
	localStorage.setItem("lang", lang);
	langToggle.textContent = lang.toUpperCase();
}

function initLanguage() {
	const savedLang = localStorage.getItem("lang") || "pl";
	setLanguage(savedLang);
}

langToggle.addEventListener("click", () => {
	const current = localStorage.getItem("lang") || "pl";
	const next = current === "pl" ? "en" : "pl";
	setLanguage(next);
});

// Uruchomienie
initTheme();
initLanguage();
