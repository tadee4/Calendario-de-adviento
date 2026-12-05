/**
 * ÚNICO archivo que necesitás tocar para cargar las sorpresas de cada día (1 al 25).
 *
 * Propiedades opcionales por día en `CUSTOM_DAYS`:
 *  - title: título dentro del modal y al abrir la puerta
 *  - icon: emoji que queda visible cuando la puerta ya se abrió
 *  - card: { img, theme, numPos, size } -> sobrescribe la portada sin tocar illustrations.js
 *          (ej: card: { img: "img/dia2.webp", theme: "rose", numPos: "tl" })
 *  - blocks: lista con cualquier combinación de bloques:
 *      - { type: "letter", text: "...", sign: "..." }
 *      - { type: "photo", src: "img/foto.jpg", caption: "..." }
 *      - { type: "coupon", tag: "Vale por", title: "...", note: "..." }
 *      - { type: "song", title: "...", artist: "...", url: "https://..." }
 *      - { type: "trivia", question: "...", options: ["..."], answerIndex: 0, reward: "..." }
 *      - { type: "reveal", coverText: "Tocá para revelar", secret: "..." }
 *      - { type: "custom", render(el) { ...return nodoDOM; } }  // Para un juego o bloque único
 */

window.Advent = window.Advent || {};

(() => {
    const CUSTOM_DAYS = {
        1: {
            title: "El comienzo de diciembre",
            icon: "💌",
            blocks: [
                {
                    type: "letter",
                    text: "Bienvenido diciembre.\n\nArmé este calendario para que cada día tengas una pequeña sorpresa mía hasta Navidad. No hace falta apurarse: disfrutá una puertita por día.",
                    sign: "Con amor"
                }
            ]
        },
        2: {
            title: "Un recuerdo nuestro",
            icon: "📸",
            blocks: [
                {
                    type: "photo",
                    src: "",
                    caption: "Acá podés poner una foto favorita de ustedes dos (ej: img/dia2.jpg)"
                },
                {
                    type: "letter",
                    text: "Cada vez que veo esta foto me acuerdo de lo bien que la pasamos ese día."
                }
            ]
        },
        3: {
            title: "Un vale especial",
            icon: "🎟️",
            blocks: [
                {
                    type: "coupon",
                    tag: "Vale canjeable",
                    title: "Noche de pelis + comida favorita",
                    note: "Elegís la peli y la comida. Sin fecha de vencimiento."
                }
            ]
        },
        4: {
            title: "Esta canción me recuerda a vos",
            icon: "🎵",
            blocks: [
                {
                    type: "song",
                    title: "Canción dedicada (ejemplo)",
                    artist: "Artista",
                    url: "https://open.spotify.com/"
                },
                {
                    type: "letter",
                    text: "Cada vez que suena este tema pienso automáticamente en vos."
                }
            ]
        },
        5: {
            title: "Mini trivia sobre nosotros",
            icon: "🎯",
            blocks: [
                {
                    type: "trivia",
                    question: "¿Ejemplo: dónde fue nuestra primera salida?",
                    options: ["En un café", "En el cine", "A caminar por la plaza"],
                    answerIndex: 0,
                    reward: "¡Correcto! Te ganaste un abrazo enorme hoy."
                }
            ]
        },
        6: {
            title: "Sorpresa oculta",
            icon: "✨",
            blocks: [
                {
                    type: "reveal",
                    coverText: "Tocá acá para descubrir la sorpresa",
                    secret: "Hoy te espera un detalle especial cuando nos veamos ❤"
                }
            ]
        },
        25: {
            title: "¡Feliz Navidad, mi amor!",
            icon: "🎄",
            featured: true,
            blocks: [
                {
                    type: "letter",
                    text: "Llegamos al último día del calendario.\n\nGracias por hacer de cada día del año algo mucho más lindo. Este es el espacio reservado para tu gran sorpresa de Navidad.",
                    sign: "Te amo"
                },
                {
                    type: "coupon",
                    tag: "Regalo final",
                    title: "Gran sorpresa de Navidad",
                    note: "Podés combinar carta, foto, video o lo que quieras acá."
                }
            ]
        }
    };

    const TOTAL_DAYS = 25;

    window.Advent.DAYS = Array.from({ length: TOTAL_DAYS }, (_, i) => {
        const day = i + 1;
        const custom = CUSTOM_DAYS[day];
        const defaultArt = window.Advent.ART?.[day] || {};

        return {
            day,
            icon: custom?.icon ?? "🎁",
            title: custom?.title ?? `Sorpresa del día ${day}`,
            featured: Boolean(custom?.featured || day === TOTAL_DAYS),
            card: { ...defaultArt, ...custom?.card },
            blocks: custom?.blocks ?? [
                {
                    type: "letter",
                    text: `Espacio listo para la sorpresa del día ${day}.\n\nPodés cargar una carta, foto, vale, canción o mini-juego desde js/days.js.`
                }
            ]
        };
    });
})();
