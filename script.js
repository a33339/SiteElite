document.addEventListener("DOMContentLoaded", function () {

    /* ================= MENU MOBILE ================= */

    const menuToggle = document.getElementById("menu-toggle");
    const navLinks = document.getElementById("nav-links");

    menuToggle.addEventListener("click", function () {
        navLinks.classList.toggle("active");
    });


    /* ================= DARK / LIGHT MODE ================= */

    const themeToggle = document.getElementById("theme-toggle");

    themeToggle.addEventListener("click", function () {
        document.body.classList.toggle("light-mode");

        if (document.body.classList.contains("light-mode")) {
            themeToggle.textContent = "☀️";
            localStorage.setItem("theme", "light");
        } else {
            themeToggle.textContent = "🌙";
            localStorage.setItem("theme", "dark");
        }
    });

    if (localStorage.getItem("theme") === "light") {
        document.body.classList.add("light-mode");
        themeToggle.textContent = "☀️";
    }


    /* ================= ANIMAÇÃO AO SCROLL ================= */

    const elements = document.querySelectorAll(".fade-in");

    const observer = new IntersectionObserver(function (entries) {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add("visible");
            }
        });
    });

    elements.forEach(element => {
        observer.observe(element);
    });


    /* ================= FORMULÁRIO ================= */

    const form = document.getElementById("contact-form");
    const message = document.getElementById("form-message");
    const loading = document.getElementById("form-loading");

    form.addEventListener("submit", function (event) {
        event.preventDefault();

        const name = document.getElementById("name").value.trim();
        const email = document.getElementById("email").value.trim();
        const msg = document.getElementById("message").value.trim();

        if (name === "" || email === "" || msg === "") {
            message.textContent = "Por favor, preenche todos os campos.";
            message.style.color = "red";
            message.classList.add("visible");
            return;
        }

        // Mostra loading
        loading.style.display = "block";
        message.classList.remove("visible");

        // Simula envio
        setTimeout(() => {
            loading.style.display = "none";

            message.textContent = "Mensagem enviada com sucesso!"
            message.style.color = "green";
            message.classList.add("visible");

            form.reset();

            setTimeout(() => {
                message.classList.remove("visible");
            }, 3000);

        }, 1500);
    });

    /* ================= FILTRO DE PROJETOS ================= */

    const filterButtons = document.querySelectorAll(".filter-btn");
    const projectCards = document.querySelectorAll(".project-card");

    filterButtons.forEach(button => {
        button.addEventListener("click",  function () {

            // remover active dos outros
            filterButtons.forEach(btn => btn.classList.remove("active"));
            this.classList.ad("active");

            const filter = this.getAtribute("data-filter");

            projectCards.forEach(card => {
                const category = card.getAttribute("data-category");

                if (filter === "all" || filter === category) {
                    card.style.display = "block";
                } else {
                    card.style.display = "none";
                }
            });

        });
    });


    /* ================= MODAL PROJETOS ================= */

    const modal = document.getElementById("project-modal");
    const modalTitle = document.getElementById("modal-title");
    const modalDescription = document.getElementById("modal-description");
    const closeModal = document.querySelector(".close-modal");

    projectCards.forEach(card => {
        card.addEventListener("click", function () {

            const title = this.querySelector("h3").textContent;
            const description = this.querySelector("p").textContent;

            modal.style.display = "flex";
        });
    });

    closeModal.addEventListener("click", function () {
        modal.style.display = "none";
    });

    window.addEventListener("click", function (event) {
        if (event.target === modal) {
            modal.style.display = "none";
        }
    })


    /* ================= NAVBAR SCROLL EFFECT ================= */

    const navbar = document.querySelector(".navbar");

    window.addEventListener("scroll", function () {
        if (this.window.scrollY > 50) {
            navbar.classList.add("scrolled");
        } else {
            navbar.classList.remove("scrolled");
        }
    });


    /* ================= SCROLL PROGRESS BAR ================= */
    const progressBar = document.getElementById("scroll-progress");

    window.addEventListener("scroll", function () {
        const scrollTop = this.window.scrollY;
        const docHeight = this.document.body.scrollHeight - window.innerHeight;
        const progress = (scrollTop / docHeight) * 100;

        progressBar.style.width = progress + "%";
    });


    /* ================= INDICADOR DE SEÇÃO ATIVA ================= */
    const sections = document.querySelectorAll("section");

    window.addEventListener("scroll", function () {
        let current = "";

        sections.forEach(section => {
            const sectionTop = section.offsetTop - 100;

            if (this.window.scrollY >= sectionTop) {
                current = section.getAttribute("id");
            }
        });

        this.document.querySelectorAll(".nav-link").forEach(link => {
            link.classList.remove("active");

            if (link.getAttribute("href") === `#${document}`) {
                link.classList.add("active");
            }
        });
    });

});