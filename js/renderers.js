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
            const downloadBtn = el(
                "button",
                {
                    type: "button",
                    className: "block-coupon__btn",
                    onClick: async () => {
                        await downloadCouponImage(block);
                        downloadBtn.textContent = "✓ Vale descargado";
                        setTimeout(() => {
                            downloadBtn.textContent = "Descargar vale";
                        }, 2200);
                    }
                },
                "Descargar vale"
            );

            return el(
                "div",
                { className: "block-coupon" },
                el("span", { className: "block-coupon__tag" }, block.tag || "Vale especial"),
                el("h3", { className: "block-coupon__title" }, block.title || ""),
                block.note && el("p", { className: "block-coupon__note" }, block.note),
                downloadBtn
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

        secret(block) {
            const normalize = (str) =>
                String(str || "")
                    .trim()
                    .toLowerCase()
                    .normalize("NFD")
                    .replace(/[\u0300-\u036f]/g, "");

            const validAnswers = (Array.isArray(block.answer) ? block.answer : [block.answer]).map(normalize);
            const input = el("input", {
                type: "text",
                className: "block-secret__input",
                placeholder: block.placeholder || "Escribí la palabra secreta...",
                autocomplete: "off"
            });
            const submitBtn = el("button", { type: "submit", className: "block-secret__btn" }, "Probar");
            const feedback = el("p", { className: "block-trivia__feedback" });
            const rewardWrap = el("div", { className: "block-secret__reward", hidden: true });

            const form = el(
                "form",
                {
                    className: "block-secret__form",
                    onSubmit: (e) => {
                        e.preventDefault();
                        const attempt = normalize(input.value);
                        if (!attempt) return;

                        if (validAnswers.includes(attempt)) {
                            input.disabled = true;
                            submitBtn.disabled = true;
                            feedback.classList.remove("is-error");
                            feedback.textContent = block.successText || "¡Adivinaste! ✨";
                            rewardWrap.hidden = false;
                            if (block.rewardBlocks?.length) {
                                rewardWrap.replaceChildren(window.Advent.renderBlocks(block.rewardBlocks));
                            } else if (block.reward) {
                                rewardWrap.replaceChildren(el("p", { className: "block-letter" }, block.reward));
                            }
                        } else {
                            feedback.classList.add("is-error");
                            feedback.textContent = block.errorText || "Mmm no es esa... ¡probá de nuevo!";
                            input.focus();
                        }
                    }
                },
                input,
                submitBtn
            );

            return el(
                "div",
                { className: "block-secret" },
                el("p", { className: "block-trivia__q" }, block.hint || "Adiviná la palabra secreta"),
                form,
                feedback,
                rewardWrap
            );
        },

        custom(block) {
            return typeof block.render === "function" ? block.render(el) : null;
        }
    };

    function wrapLines(ctx, text, maxWidth) {
        const lines = [];
        for (const paragraph of String(text || "").split("\n")) {
            let line = "";
            for (const word of paragraph.split(/\s+/)) {
                const candidate = line ? `${line} ${word}` : word;
                if (ctx.measureText(candidate).width > maxWidth && line) {
                    lines.push(line);
                    line = word;
                } else {
                    line = candidate;
                }
            }
            if (line) lines.push(line);
        }
        return lines;
    }

    async function downloadCouponImage(block) {
        if (document.fonts?.ready) await document.fonts.ready;

        const w = 1080;
        const h = 620;
        const pad = 28;
        const r = 36;
        const canvas = document.createElement("canvas");
        canvas.width = w;
        canvas.height = h;
        const ctx = canvas.getContext("2d");

        // Fondo degradado rojo vino con bordes redondeados
        const bg = ctx.createLinearGradient(0, 0, w, h);
        bg.addColorStop(0, "#4a0e17");
        bg.addColorStop(1, "#6b1422");
        ctx.beginPath();
        ctx.roundRect(0, 0, w, h, r);
        ctx.fillStyle = bg;
        ctx.fill();

        // Borde punteado dorado igual al de la página
        ctx.save();
        ctx.beginPath();
        ctx.roundRect(pad, pad, w - pad * 2, h - pad * 2, r - 10);
        ctx.strokeStyle = "#e6bf78";
        ctx.lineWidth = 5;
        ctx.setLineDash([18, 12]);
        ctx.stroke();
        ctx.restore();

        ctx.textAlign = "center";
        ctx.textBaseline = "middle";

        // Preparar líneas para centrar verticalmente todo el contenido
        const tag = (block.tag || "Vale especial").toUpperCase();
        ctx.font = "700 58px 'Quicksand', sans-serif";
        const titleLines = wrapLines(ctx, block.title || "", w - 160);
        ctx.font = "500 32px 'Nunito', sans-serif";
        const noteLines = block.note ? wrapLines(ctx, block.note, w - 180) : [];

        const totalHeight =
            40 +
            36 +
            titleLines.length * 70 +
            (noteLines.length ? 26 + noteLines.length * 44 : 0) +
            54;
        let y = (h - totalHeight) / 2 + 20;

        // Etiqueta superior
        ctx.font = "700 24px 'Nunito', sans-serif";
        ctx.fillStyle = "#e6bf78";
        ctx.fillText(tag.split("").join(" "), w / 2, y);
        y += 56;

        // Título principal
        ctx.font = "700 58px 'Quicksand', sans-serif";
        ctx.fillStyle = "#fdf6ec";
        for (const line of titleLines) {
            ctx.fillText(line, w / 2, y);
            y += 70;
        }

        // Nota opcional
        if (noteLines.length) {
            y += 14;
            ctx.font = "500 32px 'Nunito', sans-serif";
            ctx.fillStyle = "#dfcfc4";
            for (const line of noteLines) {
                ctx.fillText(line, w / 2, y);
                y += 44;
            }
        }

        // Detalle inferior sutil
        ctx.font = "600 26px 'Nunito', sans-serif";
        ctx.fillStyle = "#f2b8c6";
        ctx.fillText("✦   ❤   ✦", w / 2, h - 72);

        const slug = (block.title || "especial")
            .toLowerCase()
            .normalize("NFD")
            .replace(/[\u0300-\u036f]/g, "")
            .replace(/[^a-z0-9]+/g, "-")
            .replace(/(^-|-$)/g, "");

        const link = document.createElement("a");
        link.download = `vale-${slug || "especial"}.png`;
        link.href = canvas.toDataURL("image/png");
        link.click();
    }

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
