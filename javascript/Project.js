//#region Countdown
function initializeCountdown() {
    const countdownElement = document.getElementById("countdown");

    if (!countdownElement) {
        return;
    }

    const countdownDate = new Date(2026, 11, 18, 12, 0, 0).getTime();

    function updateCountdown() {
        const distance = countdownDate - new Date().getTime();

        if (distance <= 0) {
            countdownElement.parentElement.remove();
            window.clearInterval(countdownTimer);
            return;
        }

        const days = Math.floor(distance / (1000 * 60 * 60 * 24));
        const hours = Math.floor((distance % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));
        const minutes = Math.floor((distance % (1000 * 60 * 60)) / (1000 * 60));
        const seconds = Math.floor((distance % (1000 * 60)) / 1000);

        countdownElement.textContent = days + " dagen " + hours + " uur " +
            minutes + " minuten " + seconds + " seconden";
    }

    const countdownTimer = window.setInterval(updateCountdown, 1000);
    updateCountdown();
}
//#endregion

//#region Theme toggle
function initializeThemeToggle() {
    const themePreferenceKey = "theme-preference-v2";
    const themeToggle = document.getElementById("theme-toggle");
    const savedTheme = localStorage.getItem(themePreferenceKey);

    function setTheme(isDarkMode) {
        document.documentElement.classList.toggle("dark-mode", isDarkMode);
        themeToggle.setAttribute("aria-pressed", String(isDarkMode));
        themeToggle.textContent = isDarkMode ? "Lichte modus" : "Donkere modus";
    }

    setTheme(savedTheme === "dark");

    themeToggle.addEventListener("click", function () {
        const isDarkMode = document.documentElement.classList.contains("dark-mode");
        setTheme(!isDarkMode);
        localStorage.setItem(themePreferenceKey, isDarkMode ? "light" : "dark");
        console.log("De gebruiker heeft op de dark mode knop geklikt.");
    });
}
//#endregion

//#region Greeting
function getGreeting(hour) {
    if (hour < 6) {
        return "Goedenacht";
    }

    if (hour < 12) {
        return "Goedemorgen";
    }

    if (hour < 18) {
        return "Goedemiddag";
    }

    return "Goedenavond";
}

function showGreeting() {
    const isHomePage = window.location.pathname === "/" ||
        window.location.pathname.toLowerCase() === "/index.html";

    if (isHomePage && sessionStorage.getItem("greeting-shown") !== "yes") {
        const greetingText = getGreeting(new Date().getHours()) +
            "! Welkom bij mijn portfolio.";
        window.alert(greetingText);
        sessionStorage.setItem("greeting-shown", "yes");
    }
}
//#endregion

//#region Cookie consent
function initializeCookieConsent() {
    const cookieConsentKey = "cookie-consent";
    let cookieConsent = localStorage.getItem(cookieConsentKey);

    if (cookieConsent === null) {
        const message = "Deze website gebruikt cookies op alle pagina's. " +
            "Wil je cookies toestaan?";
        cookieConsent = window.confirm(message) ? "accepted" : "denied";
        localStorage.setItem(cookieConsentKey, cookieConsent);
    }

    if (cookieConsent === "accepted") {
        console.log("De gebruiker heeft de cookies geaccepteerd.");
    } else {
        console.log("De gebruiker heeft de cookies geweigerd.");
    }
}
//#endregion

//#region Image hover logging
function initializeImageHoverLogging() {
    const pictures = document.querySelectorAll("img");

    pictures.forEach(function (picture) {
        picture.addEventListener("mouseenter", function () {
            console.log("De gebruiker hovert over het plaatje: " + picture.alt);
        });
    });
}
//#endregion

//#region Mobile menu
function initializeMobileMenu() {
    const menuButton = document.getElementById("menu-knop");
    const navbar = document.querySelector("nav");

    menuButton.addEventListener("click", function () {
        navbar.classList.toggle("open");
        console.log("De gebruiker heeft op de menuknop geklikt.");
    });
}
//#endregion

//#region Page initialization
initializeCountdown();
initializeThemeToggle();
showGreeting();
initializeCookieConsent();
initializeImageHoverLogging();
initializeMobileMenu();

console.log("De gebruiker heeft de pagina geladen.");
//#endregion
