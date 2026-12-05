/**
 * Lógica principal del Calendario de Adviento.
 * - Desbloquea automáticamente del 1 al 25 de diciembre según la fecha real.
 * - Guarda en localStorage los días abiertos.
 * - Modo prueba oculto: `?preview=1` en la URL o 5 toques rápidos en el ❤ del subtítulo.
 */

(() => {
    const CONFIG = {
        storageKey: "advent_opened_days_v1",
        targetMonth: 11 // Diciembre (0-indexado en JS)
    };

    const { DAYS, el, renderBlocks } = window.Advent;
    const daysByNumber = new Map(DAYS.map((item) => [item.day, item]));

    const dom = {
        grid: document.getElementById("calendarGrid"),
        modal: document.getElementById("surpriseModal"),
        modalBadge: document.getElementById("modalDayBadge"),
        modalTitle: document.getElementById("modalTitle"),
        modalBody: document.getElementById("modalBody"),
        modalClose: document.getElementById("modalClose"),
        toast: document.getElementById("toast"),
        previewBar: document.getElementById("previewBar"),
        secretTrigger: document.getElementById("secretTrigger"),
        resetBtn: document.getElementById("resetProgressBtn"),
        exitPreviewBtn: document.getElementById("exitPreviewBtn")
    };

    let previewMode = new URLSearchParams(window.location.search).has("preview");
    const openedDays = loadOpenedDays();
    let isAnimating = false;
    let toastTimer = null;
    let secretClicks = 0;
    let secretTimer = null;

    function loadOpenedDays() {
        try {
            const raw = localStorage.getItem(CONFIG.storageKey);
            return new Set(raw ? JSON.parse(raw) : []);
        } catch {
            return new Set();
        }
    }

    function saveOpenedDays() {
        try {
            localStorage.setItem(CONFIG.storageKey, JSON.stringify([...openedDays]));
        } catch {
            // Ignora si el navegador bloquea storage
        }
    }

    function getCurrentDecemberDay() {
        const now = new Date();
        return now.getMonth() === CONFIG.targetMonth ? now.getDate() : 0;
    }

    function isDayUnlocked(day) {
        return previewMode || day <= getCurrentDecemberDay();
    }

    function showToast(message) {
        dom.toast.textContent = message;
        dom.toast.classList.add("is-visible");
        clearTimeout(toastTimer);
        toastTimer = setTimeout(() => dom.toast.classList.remove("is-visible"), 2600);
    }

    function openModal(item) {
        dom.modalBadge.textContent = `Día ${item.day} · Diciembre`;
        dom.modalTitle.textContent = item.title;
        dom.modalBody.replaceChildren(renderBlocks(item.blocks));
        if (!dom.modal.open) dom.modal.showModal();
    }

    function playOpenAnimation(button, item, onDone) {
        const front = button.querySelector(".door__front");
        if (!front || typeof front.animate !== "function") {
            onDone();
            return;
        }

        isAnimating = true;
        const rect = button.getBoundingClientRect();
        const dx = window.innerWidth / 2 - (rect.left + rect.width / 2);
        const dy = window.innerHeight / 2 - (rect.top + rect.height / 2);
        const targetScale = Math.min(2.1, Math.max(1.3, 240 / Math.max(rect.width, rect.height)));
        const lerp = (a, b, t) => a + (b - a) * t;

        const clone = front.cloneNode(true);
        clone.classList.add("reveal-card", `door--${item.card.theme || "wine"}`);
        if (item.card.size) clone.classList.add(`door--${item.card.size}`);
        Object.assign(clone.style, {
            left: `${rect.left}px`,
            top: `${rect.top}px`,
            width: `${rect.width}px`,
            height: `${rect.height}px`
        });

        const stage = el("div", { className: "reveal-stage", "aria-hidden": "true" }, clone);
        button.style.visibility = "hidden";
        document.body.append(stage);

        const anim = clone.animate(
            [
                {
                    offset: 0,
                    transform: "perspective(900px) translate3d(0px, 0px, 0) scale(1) rotateY(0deg)",
                    opacity: 1
                },
                {
                    offset: 0.3,
                    transform: `perspective(900px) translate3d(${dx * 0.4}px, ${dy * 0.4}px, 0) scale(${lerp(1, targetScale, 0.22)}) rotateY(90deg)`,
                    opacity: 1
                },
                {
                    offset: 0.6,
                    transform: `perspective(900px) translate3d(${dx * 0.82}px, ${dy * 0.82}px, 0) scale(${lerp(1, targetScale, 0.65)}) rotateY(360deg)`,
                    opacity: 1
                },
                {
                    offset: 0.86,
                    transform: `perspective(900px) translate3d(${dx}px, ${dy}px, 0) scale(${targetScale}) rotateY(900deg)`,
                    opacity: 1
                },
                {
                    offset: 1,
                    transform: `perspective(900px) translate3d(${dx}px, ${dy}px, 0) scale(${targetScale * 1.15}) rotateY(1080deg)`,
                    opacity: 0
                }
            ],
            { duration: 850, easing: "linear", fill: "forwards" }
        );

        let finished = false;
        const finish = () => {
            if (finished) return;
            finished = true;
            stage.remove();
            button.style.visibility = "";
            isAnimating = false;
            onDone();
        };

        anim.onfinish = finish;
        setTimeout(finish, 950);
    }

    function buildArtwork(card) {
        if (card.img) {
            return el("img", {
                src: card.img,
                alt: "",
                className: "door__art",
                loading: "lazy",
                decoding: "async",
                "aria-hidden": "true"
            });
        }
        const svg = document.createElementNS("http://www.w3.org/2000/svg", "svg");
        svg.setAttribute("viewBox", "0 0 100 100");
        svg.setAttribute("class", "door__art");
        svg.setAttribute("aria-hidden", "true");
        svg.innerHTML = card.svg || "";
        return svg;
    }

    function renderCalendar() {
        const today = getCurrentDecemberDay();
        const fragment = document.createDocumentFragment();

        for (const item of DAYS) {
            const { card } = item;
            const unlocked = isDayUnlocked(item.day);
            const opened = openedDays.has(item.day);
            const isToday = !previewMode && item.day === today && !opened;

            const door = el(
                "button",
                {
                    type: "button",
                    "data-day": String(item.day),
                    className: [
                        "door",
                        `door--${card.theme || "wine"}`,
                        card.size ? `door--${card.size}` : "",
                        item.featured ? "door--featured" : "",
                        !unlocked ? "is-locked" : "",
                        opened ? "is-opened" : "",
                        isToday ? "is-today" : ""
                    ].filter(Boolean).join(" "),
                    "aria-label": `Día ${item.day}${unlocked ? "" : " (bloqueado)"}`
                },
                unlocked &&
                    el(
                        "div",
                        { className: "door__inside" },
                        el("span", { className: "door__inside-icon" }, item.icon),
                        el("span", { className: "door__inside-label" }, item.title),
                        el("span", { className: "door__inside-hint" }, "Ver de nuevo")
                    ),
                el(
                    "div",
                    { className: "door__front" },
                    buildArtwork(card),
                    el("span", { className: `door__number door__number--${card.numPos || "tl"}` }, String(item.day))
                )
            );

            fragment.append(door);
        }

        dom.grid.replaceChildren(fragment);
        dom.previewBar.hidden = !previewMode;
    }

    // Delegación de eventos: un solo listener para todas las puertas
    dom.grid.addEventListener("click", (e) => {
        if (isAnimating) return;
        const button = e.target.closest(".door");
        if (!button) return;

        const item = daysByNumber.get(Number(button.dataset.day));
        if (!item) return;

        if (!isDayUnlocked(item.day)) {
            button.classList.remove("is-shake");
            void button.offsetWidth;
            button.classList.add("is-shake");
            showToast(`Todavía falta ✨ Se desbloquea el ${item.day} de diciembre`);
            return;
        }

        if (!openedDays.has(item.day)) {
            openedDays.add(item.day);
            saveOpenedDays();
            playOpenAnimation(button, item, () => {
                button.classList.add("is-opened");
                button.classList.remove("is-today");
                openModal(item);
            });
        } else {
            openModal(item);
        }
    });

    dom.modalClose.addEventListener("click", () => dom.modal.close());
    dom.modal.addEventListener("click", (e) => {
        if (e.target === dom.modal) dom.modal.close();
    });

    dom.secretTrigger.addEventListener("click", () => {
        secretClicks += 1;
        clearTimeout(secretTimer);
        secretTimer = setTimeout(() => (secretClicks = 0), 2500);
        if (secretClicks >= 5) {
            secretClicks = 0;
            previewMode = !previewMode;
            renderCalendar();
            showToast(previewMode ? "Modo prueba activado" : "Modo normal activado");
        }
    });

    dom.resetBtn.addEventListener("click", () => {
        openedDays.clear();
        saveOpenedDays();
        renderCalendar();
        showToast("Progreso reiniciado");
    });

    dom.exitPreviewBtn.addEventListener("click", () => {
        previewMode = false;
        renderCalendar();
    });

    renderCalendar();
})();
