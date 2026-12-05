/**
 * ÚNICO archivo que necesitás tocar para cargar las sorpresas de cada día (1 al 25).
 *
 * Propiedades opcionales por día en `CUSTOM_DAYS`:
 *  - title: título dentro del modal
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
                    text: "Bienvenida Mi amor.\n\nArmé este calendario para que cada día tengas una sorpresita mía hasta Navidad(esta armado rapido porque ALGUIEN me aviso tarde de la existencia de esto).",
                    sign: "Con amor Tadeo"
                }
            ]
        },
        2: {
            title: "Un recuerdo nuestro",
            icon: "📸",
            blocks: [
                {
                    type: "photo",
                    src: "img/di2.webp",
                    caption: ""
                },
                {
                    type: "letter",
                    text: "Cada vez que veo esta foto me acuerdo de lo bien que la pasamos ese fin de semana."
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
                    title: "Noche de pelis + comida ",
                    note: "Vemos la peli que quieras y te cocino lo que quieras. Sin fecha de vencimiento."
                }
            ]
        },
        4: {
            title: "Esta canción me recuerda a vos",
            icon: "🎵",
            blocks: [
                {
                    type: "song",
                    title: "En un solo dia",
                    artist: "Morat",
                    url: "https://open.spotify.com/intl-es/track/2quYcQ34rPm5AtvpNCWDsg?si=20428856a20d48ee"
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
                    question: "¿En donde nos juntamos por primera ves?",
                    options: ["El cerro", "Tu casa", "La 63"],
                    answerIndex: 0,
                    reward: "¡Correcto! Te ganaste muchos besitos."
                }
            ]
        },
        6: {
            title: "Un vale especial",
            icon: "🎟️",
            blocks: [
                {
                    type: "coupon",
                    tag: "Vale canjeable",
                    title: "El helado que quieras",
                    note: "Vamos a grido y elegis lo que quieras"
                }
            ]
        },
        7: {
           title: "Primer semana de diciembre",
            icon: "💌",
            blocks: [
                {
                    type: "letter",
                    text: "Nose que estaremos haciendo este dia pero lo mas seguro es que estudiando asi que aprovecho para decirte que le metas con todo, que ya termina el año y vas a podes descansar bien como tanto te mereces mi amor",
                    sign: "Con amor Tadeo"
                }
            ] 
        },
        8:{
            title:"Mini trivia sobre nosotros",
            blocks:[
                {
                    type: "trivia",
                    question: "¿Cual fue nuestra primera interaccion en bariloche?",
                    options: ["Noche de disfraces", "Ultima noche", "En el aeropuerto","En la charla del indio"],
                    answerIndex: 3,
                    reward: "¡Correcto! Te ganaste un abracito muy largo."
                }
            ]
        },
        9:{
           title: "Un recuerdo nuestro",
            icon: "📸",
            blocks: [
                {
                    type: "photo",
                    src: "img/dia9.webp",
                    caption: ""
                },
                {
                    type: "letter",
                    text: "Esta foto me hace acordar de lo hermoso que es empezar el año con el amor de mi vida"
                }
            ] 
        },
        10: {
            title: "Otra canción que es nuestra",
            blocks: [
                {
                    type: "song",
                    title: "Nombre de la canción",
                    artist: "Artista",
                    url: "https://open.spotify.com/intl-es/track/45J4avUb9Ni0bnETYaYFVJ?si=e295d23ec0104be4"
                },
                {
                    type: "letter",
                    text: "Estuvimos escuchando tanto esta cancion que ya es imposible no acordarme de vos cuando la escucho"
                }
            ]
        },
        11: {
            title: "Sorpresa oculta",
            blocks: [
                {
                    type: "reveal",
                    coverText: "Tocá acá para descubrir tu sorpresa de hoy",
                    secret: "Hoy vamos a comprar facturitas y a ir a tomar mates al autodromo(si el dia acompaña)❤"
                }
            ]
        },
        12: {
            title: "5 cosas que amo de vos",
            blocks: [
                {
                    type: "letter",
                    text: "1. Cómo te reís cuando miramos reels juntos\n2. Tus ataques de amor\n3. Cuando hablas de cosas de tu carrera\n4. Lo compañera que sos conmigo\n5. Que no te rendis aunque estes en un mal momento",
                    sign: "Te amo, Tadeo"
                }
            ]
        },
        13: {
            title: "Un vale especial",
            blocks: [
                {
                    type: "coupon",
                    tag: "Vale canjeable",
                    title: "Una limonada en ogham",
                    note: "Elegís cuándo y vamos. Sin fecha de vencimiento."
                }
            ]
        },
        14: {
            title: "Palabra secreta",
            blocks: [
                {
                    type: "secret",
                    hint: "Pista: Primer lugar del mundo donde viajariamos si nos dan a elegir",
                    answer: ["disney"],
                    reward: "¡Exacto! te ganaste un viaje a disney pagado por vos❤"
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
