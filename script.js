
// ================================
// MENU NAVIGASI HP
// ================================
const menuIcon = document.querySelector("#menu-icon");
const navbar = document.querySelector(".navbar");
const navLinks = document.querySelectorAll(".navbar a");

if (menuIcon && navbar) {
    menuIcon.addEventListener("click", () => {
        navbar.classList.toggle("active");

        const isOpen = navbar.classList.contains("active");

        menuIcon.classList.toggle("bx-menu", !isOpen);
        menuIcon.classList.toggle("bx-x", isOpen);
        menuIcon.setAttribute("aria-expanded", String(isOpen));
    });
}

// Tutup menu setelah salah satu navigasi diklik
navLinks.forEach((link) => {
    link.addEventListener("click", () => {
        navbar?.classList.remove("active");

        if (menuIcon) {
            menuIcon.classList.remove("bx-x");
            menuIcon.classList.add("bx-menu");
            menuIcon.setAttribute("aria-expanded", "false");
        }
    });
});

// ================================
// NAVIGASI AKTIF SAAT SCROLL
// ================================
const sections = document.querySelectorAll("section[id]");

function updateActiveNavigation() {
    let currentSection = "";

    sections.forEach((section) => {
        const sectionTop = section.offsetTop - 150;
        const sectionBottom = sectionTop + section.offsetHeight;

        if (
            window.scrollY >= sectionTop &&
            window.scrollY < sectionBottom
        ) {
            currentSection = section.id;
        }
    });

    navLinks.forEach((link) => {
        link.classList.toggle(
            "active",
            link.getAttribute("href") === `#${currentSection}`
        );
    });
}

window.addEventListener("scroll", updateActiveNavigation);
updateActiveNavigation();

// ================================
// POP-UP BACA SELENGKAPNYA
// ================================
const modal = document.querySelector("#readMoreModal");
const modalTitle = document.querySelector("#modalTitle");
const modalText = document.querySelector("#modalText");
const modalClose = document.querySelector("#modalClose");
const modalOk = document.querySelector("#modalOk");

const readMoreButtons = document.querySelectorAll(".read-more");
const projectButtons = document.querySelectorAll(".project-link");

let lastFocusedElement = null;

function openModal(title, detail, trigger) {
    if (!modal || !modalTitle || !modalText) return;

    lastFocusedElement = trigger || document.activeElement;

    modalTitle.textContent = title || "Informasi";
    modalText.textContent = detail || "Informasi belum tersedia.";

    modal.classList.add("active");
    modal.setAttribute("aria-hidden", "false");
    document.body.classList.add("modal-open");

    modalClose?.focus();
}

function closeModal() {
    if (!modal) return;

    modal.classList.remove("active");
    modal.setAttribute("aria-hidden", "true");
    document.body.classList.remove("modal-open");

    if (lastFocusedElement && typeof lastFocusedElement.focus === "function") {
        lastFocusedElement.focus();
    }
}

// Tombol Baca Selengkapnya
readMoreButtons.forEach((button) => {
    button.addEventListener("click", () => {
        const title =
            button.dataset.title || "Informasi Selengkapnya";

        const detail =
            button.dataset.detail ||
            "Informasi selengkapnya belum tersedia.";

        openModal(title, detail, button);
    });
});

// Tombol detail proyek
projectButtons.forEach((button) => {
    button.addEventListener("click", () => {
        const title =
            button.dataset.title || "Detail Proyek";

        const detail =
            button.dataset.detail ||
            "Detail proyek belum tersedia.";

        openModal(title, detail, button);
    });
});

// Tutup dengan tombol X
modalClose?.addEventListener("click", closeModal);

// Tutup dengan tombol Mengerti
modalOk?.addEventListener("click", closeModal);

// Tutup jika area gelap di luar pop-up diklik
modal?.addEventListener("click", (event) => {
    if (event.target === modal) {
        closeModal();
    }
});

// Tutup menggunakan tombol Escape
document.addEventListener("keydown", (event) => {
    if (
        event.key === "Escape" &&
        modal?.classList.contains("active")
    ) {
        closeModal();
    }
});

// ================================
// ANIMASI TEKS
// ================================
const textElement = document.querySelector(".multiple-text");

const textOptions = [
    "Pelajar",
    "Web Developer Pemula",
    "Kreator Digital",
    "Pecinta Teknologi"
];

let textIndex = 0;
let characterIndex = 0;
let deleting = false;
let typingTimer;

function typeAnimation() {
    if (!textElement) return;

    const currentText = textOptions[textIndex];

    if (!deleting) {
        characterIndex++;

        textElement.textContent = currentText.slice(
            0,
            characterIndex
        );

        if (characterIndex >= currentText.length) {
            deleting = true;
            typingTimer = setTimeout(typeAnimation, 1400);
            return;
        }

        typingTimer = setTimeout(typeAnimation, 100);
    } else {
        characterIndex--;

        textElement.textContent = currentText.slice(
            0,
            characterIndex
        );

        if (characterIndex <= 0) {
            deleting = false;
            textIndex = (textIndex + 1) % textOptions.length;

            typingTimer = setTimeout(typeAnimation, 350);
            return;
        }

        typingTimer = setTimeout(typeAnimation, 45);
    }
}

if (textElement) {
    textElement.textContent = "";
    typeAnimation();
}

// ================================
// EFEK MUNCUL SAAT SCROLL
// ================================
const revealElements = document.querySelectorAll(
    ".home-content, .home-img, .about-img, .about-content, " +
    ".services-box, .portfolio-box, .contact form"
);

if ("IntersectionObserver" in window) {
    const revealObserver = new IntersectionObserver(
        (entries, observer) => {
            entries.forEach((entry) => {
                if (entry.isIntersecting) {
                    entry.target.classList.add("show-on-scroll");
                    observer.unobserve(entry.target);
                }
            });
        },
        {
            threshold: 0.12
        }
    );

    revealElements.forEach((element) => {
        element.classList.add("reveal-on-scroll");
        revealObserver.observe(element);
    });
}

// ================================
// FORMULIR KONTAK
// ================================
const contactForm = document.querySelector("#contactForm");

if (contactForm) {
    contactForm.addEventListener("submit", (event) => {
        event.preventDefault();

        const formData = new FormData(contactForm);

        const name = String(formData.get("name") || "").trim();
        const email = String(formData.get("email") || "").trim();
        const subject = String(formData.get("subject") || "").trim();
        const message = String(formData.get("message") || "").trim();

        if (!name || !email || !subject || !message) {
            alert("Mohon lengkapi semua kolom yang wajib diisi.");
            return;
        }

        const emailInput = contactForm.querySelector(
            'input[name="email"]'
        );

        if (emailInput && !emailInput.checkValidity()) {
            emailInput.reportValidity();
            return;
        }

        openModal(
            "Pesan Siap Dibuat",
            "Terima kasih, " + name +
            "! Formulir berhasil diperiksa di browser. " +
            "Agar pesan benar-benar terkirim, website perlu " +
            "dihubungkan ke layanan email atau server.",
            contactForm.querySelector('button[type="submit"]')
        );

        // Form belum terhubung ke server, jadi tidak diklaim terkirim.
    });
}

// ================================
// TAHUN FOOTER OTOMATIS
// ================================
const footerText = document.querySelector(".footer-text p");

if (footerText) {
    footerText.innerHTML =
        `Copyright &copy; ${new Date().getFullYear()} Dindina | Semua Hak Dilindungi.`;
}
