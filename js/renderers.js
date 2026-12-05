/**
 * Renderizadores modulares de bloques.
 *
 * Para sumar un nuevo tipo reutilizable (ej. video, ruleta, memoria) sin tocar
 * nada del resto del proyecto:
 *   Advent.registerBlock("miTipo", (block, el) => el("div", {}, block.texto));
 */

window.Advent = window.Advent || {};

(() => {
    function el(tag, props = {}, ...children) {
        const node = document.createElement(tag);
        for (const [key, value] of Object.entries(props)) {
            if (key === "className") node.className = value;
            else if (key.startsWith("on") && typeof value === "function") {
                node.addEventListener(key.slice(2).toLowerCase(), value);
            } else if (value !== undefined && value !== null && value !== false) {
                node.setAttribute(key, value === true ? "" : value);
            }
        }
        for (const child of children.flat()) {
            if (child === null || child === undefined || child === false) continue;
            node.append(typeof child === "string" ? document.createTextNode(child) : child);
        }
        return node;
    }

    const BLOCK_RENDERERS = {
        letter(block) {
            return el(
                "article",
                { className: "block-letter" },
                block.text || "",
                block.sign && el("span", { className: "block-letter__sign" }, block.sign)
            );
        },

        photo(block) {
            const media = block.src
                ? el("img", {
                      src: block.src,
                      alt: block.caption || "Recuerdo",
                      loading: "lazy",
                      decoding: "async"
                  })
                : el("div", { className: "block-photo__placeholder" }, "📷 Acá va tu foto (agregá la ruta en src)");

            return el(
                "figure",
                { className: "block-photo" },
                media,
                block.caption && el("figcaption", {}, block.caption)
            );
        },

        coupon(block) {
            return el(
                "div",
                { className: "block-coupon" },
                el("span", { className: "block-coupon__tag" }, block.tag || "Vale especial"),
                el("h3", { className: "block-coupon__title" }, block.title || ""),
                block.note && el("p", { className: "block-coupon__note" }, block.note)
            );
        },

        song(block) {
            return el(
                "div",
                { className: "block-song" },
                el(
                    "div",
                    {},
                    el("div", { className: "block-song__title" }, `🎵 ${block.title || "Canción"}`),
                    block.artist && el("div", { className: "block-song__artist" }, block.artist)
                ),
                block.url &&
                    el(
                        "a",
                        {
                            className: "block-song__link",
                            href: block.url,
                            target: "_blank",
                            rel: "noopener noreferrer"
                        },
                        "Escuchar"
                    )
            );
        },

        trivia(block) {
            const feedback = el("p", { className: "block-trivia__feedback" });
            const buttons = [];

            const optionsWrap = el(
                "div",
                { className: "block-trivia__options" },
                (block.options || []).map((option, index) => {
                    const btn = el(
                        "button",
                        {
                            type: "button",
                            className: "block-trivia__btn",
                            onClick: () => {
                                const isCorrect = index === block.answerIndex;
                                btn.classList.add(isCorrect ? "is-correct" : "is-wrong");
                                feedback.classList.toggle("is-error", !isCorrect);
                                if (isCorrect) {
                                    buttons.forEach((b) => (b.disabled = true));
                                    feedback.textContent = block.reward || "¡Correcto!";
                                } else {
                                    feedback.textContent = "Casi... ¡probá con otra opción!";
                                }
                            }
                        },
                        option
                    );
                    buttons.push(btn);
                    return btn;
                })
            );

            return el(
                "div",
                { className: "block-trivia" },
                el("p", { className: "block-trivia__q" }, block.question || ""),
                optionsWrap,
                feedback
            );
        },

        reveal(block) {
            const box = el("div", { className: "block-reveal" });
            const cover = el(
                "button",
                {
                    type: "button",
                    className: "block-reveal__cover",
                    onClick: () => box.classList.add("is-revealed")
                },
                `✨ ${block.coverText || "Tocá para revelar"}`
            );
            box.append(el("p", {}, block.secret || ""), cover);
            return box;
        },

        custom(block) {
            return typeof block.render === "function" ? block.render(el) : null;
        }
    };

    window.Advent.el = el;
    window.Advent.registerBlock = (type, renderer) => {
        BLOCK_RENDERERS[type] = renderer;
    };
    window.Advent.renderBlocks = (blocks = []) => {
        const fragment = document.createDocumentFragment();
        for (const block of blocks) {
            const renderer = BLOCK_RENDERERS[block.type];
            const node = renderer ? renderer(block, el) : null;
            if (node) fragment.append(node);
        }
        return fragment;
    };
})();
