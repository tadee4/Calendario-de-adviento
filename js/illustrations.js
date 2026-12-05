/**
 * Catálogo visual por defecto para cada día (1 al 25).
 * Está indexado por número de día para que nunca se corran los índices.
 *
 * Para cambiar la imagen, color o tamaño de un día puntual NO hace falta
 * tocar este archivo: podés sobrescribir `card: { img, theme, numPos, size }`
 * directamente en `js/days.js`.
 */

window.Advent = window.Advent || {};

window.Advent.ART = {
    1: {
        theme: "cocoa",
        numPos: "tr",
        svg: `
            <rect x="20" y="42" width="52" height="42" rx="6" fill="#2d7a58"/>
            <rect x="16" y="34" width="60" height="12" rx="4" fill="#3a946b"/>
            <rect x="41" y="34" width="10" height="50" fill="#e6495c"/>
            <rect x="20" y="57" width="52" height="9" fill="#e6495c"/>
            <path d="M46 34 C34 18, 22 28, 36 34 Z" fill="#f77688"/>
            <path d="M46 34 C58 18, 70 28, 56 34 Z" fill="#f77688"/>
            <circle cx="29" cy="51" r="2" fill="#fdf6ec"/>
            <circle cx="62" cy="73" r="2" fill="#fdf6ec"/>
            <circle cx="31" cy="75" r="2" fill="#f5d17a"/>
        `
    },
    2: {
        theme: "wine",
        numPos: "br",
        svg: `
            <circle cx="48" cy="27" r="14" fill="#c77d48"/>
            <path d="M24 46 C24 41, 72 41, 72 46 C72 52, 62 54, 58 53 L64 81 C65 86, 56 89, 53 83 L48 69 L43 83 C40 89, 31 86, 32 81 L38 53 C34 54, 24 52, 24 46 Z" fill="#c77d48"/>
            <circle cx="43" cy="25" r="2" fill="#3b1b14"/>
            <circle cx="53" cy="25" r="2" fill="#3b1b14"/>
            <path d="M43 31 Q48 35 53 31" stroke="#fdf6ec" stroke-width="2.2" fill="none" stroke-linecap="round"/>
            <path d="M48 52 C48 48, 41 48, 41 53 C41 57, 48 61, 48 61 C48 61, 55 57, 55 53 C55 48, 48 48, 48 52 Z" fill="#f27999"/>
        `
    },
    3: {
        theme: "rose",
        size: "tall",
        numPos: "mr",
        svg: `
            <path d="M36 84 L36 36 C36 18, 62 18, 62 34" stroke="#fdf6ec" stroke-width="13" stroke-linecap="round" fill="none"/>
            <path d="M36 84 L36 36 C36 18, 62 18, 62 34" stroke="#d93848" stroke-width="13" stroke-linecap="round" stroke-dasharray="7 9" fill="none"/>
            <path d="M55 56 C55 52, 49 52, 49 56 C49 60, 55 63, 55 63 C55 63, 61 60, 61 56 C61 52, 55 52, 55 56 Z" fill="#821829"/>
        `
    },
    4: {
        theme: "plum",
        size: "wide",
        numPos: "tl",
        svg: `
            <path d="M68 48 C80 48, 80 70, 68 70" stroke="#2f8562" stroke-width="7" fill="none" stroke-linecap="round"/>
            <rect x="26" y="42" width="44" height="38" rx="12" fill="#2f8562"/>
            <ellipse cx="48" cy="43" rx="19" ry="6" fill="#5e3023"/>
            <circle cx="40" cy="39" r="5" fill="#fdf6ec"/>
            <circle cx="49" cy="37" r="6" fill="#fff5f7"/>
            <circle cx="57" cy="40" r="4.5" fill="#fdf6ec"/>
            <path d="M48 57 C48 53, 41 53, 41 58 C41 62, 48 66, 48 66 C48 66, 55 62, 55 58 C55 53, 48 53, 48 57 Z" fill="#f2b8c6"/>
        `
    },
    5: {
        theme: "plum",
        size: "tall",
        numPos: "tr",
        svg: `
            <rect x="43" y="76" width="12" height="12" rx="2" fill="#8a5233"/>
            <polygon points="49,18 24,52 74,52" fill="#286e4c"/>
            <polygon points="49,33 20,66 78,66" fill="#236143"/>
            <polygon points="49,47 16,79 82,79" fill="#1d5439"/>
            <polygon points="49,10 52,17 59,17 53,21 55,28 49,24 43,28 45,21 39,17 46,17" fill="#f7d060"/>
            <circle cx="42" cy="44" r="3" fill="#f27999"/>
            <circle cx="57" cy="56" r="3" fill="#f7d060"/>
            <circle cx="36" cy="68" r="3" fill="#fdf6ec"/>
            <circle cx="62" cy="71" r="3" fill="#e6495c"/>
        `
    },
    6: {
        theme: "pine",
        numPos: "bl",
        svg: `
            <g transform="rotate(-14 40 52)">
                <path d="M26 64 C26 42, 34 34, 42 34 C50 34, 58 42, 58 64 Z" fill="#f2c45a"/>
                <circle cx="42" cy="66" r="4.5" fill="#d49635"/>
            </g>
            <g transform="rotate(14 60 52)">
                <path d="M42 64 C42 42, 50 34, 58 34 C66 34, 74 42, 74 64 Z" fill="#fad67a"/>
                <circle cx="58" cy="66" r="4.5" fill="#d49635"/>
            </g>
            <ellipse cx="42" cy="30" rx="10" ry="5" transform="rotate(-25 42 30)" fill="#3ea372"/>
            <ellipse cx="58" cy="30" rx="10" ry="5" transform="rotate(25 58 30)" fill="#3ea372"/>
            <circle cx="50" cy="32" r="4" fill="#e6495c"/>
        `
    },
    7: {
        theme: "wine",
        size: "tall",
        numPos: "bl",
        svg: `
            <circle cx="54" cy="69" r="19" fill="#fdf6ec"/>
            <circle cx="54" cy="44" r="13" fill="#fdf6ec"/>
            <path d="M42 36 C44 22, 66 20, 67 36 Z" fill="#e86f3a"/>
            <circle cx="67" cy="26" r="4" fill="#f7d060"/>
            <rect x="43" y="53" width="22" height="6" rx="3" fill="#2d7a58"/>
            <rect x="45" y="57" width="6" height="13" rx="3" fill="#2d7a58"/>
            <circle cx="50" cy="42" r="1.8" fill="#2b1414"/>
            <circle cx="58" cy="42" r="1.8" fill="#2b1414"/>
            <polygon points="54,44 64,46 54,48" fill="#e86f3a"/>
            <circle cx="54" cy="67" r="2" fill="#2b1414"/>
            <circle cx="54" cy="75" r="2" fill="#2b1414"/>
        `
    },
    8: {
        theme: "plum",
        numPos: "tr",
        svg: `
            <line x1="46" y1="6" x2="46" y2="26" stroke="#f7d060" stroke-width="2.5"/>
            <rect x="40" y="24" width="12" height="7" rx="2" fill="#f7d060"/>
            <circle cx="46" cy="56" r="26" fill="#e35d3b"/>
            <path d="M22 50 Q46 60 70 50" stroke="#fdf6ec" stroke-width="3" fill="none"/>
            <path d="M22 62 Q46 72 70 62" stroke="#f7d060" stroke-width="3" fill="none"/>
            <path d="M46 44 C46 40, 39 40, 39 45 C39 49, 46 53, 46 53 C46 53, 53 49, 53 45 C53 40, 46 40, 46 44 Z" fill="#fdf6ec"/>
        `
    },
    9: {
        theme: "rose",
        size: "wide",
        numPos: "tr",
        svg: `
            <rect x="16" y="38" width="68" height="44" rx="8" fill="#fdf6ec"/>
            <path d="M18 40 L50 64 L82 40" stroke="#e6d2bc" stroke-width="3" fill="none" stroke-linejoin="round"/>
            <path d="M50 56 C50 51, 41 51, 41 57 C41 62, 50 68, 50 68 C50 68, 59 62, 59 57 C59 51, 50 51, 50 56 Z" fill="#c92a47"/>
        `
    },
    10: {
        theme: "rose",
        size: "tall",
        numPos: "bc",
        svg: `
            <path d="M36 28 L30 14 M33 20 L25 19 M64 28 L70 14 M67 20 L75 19" stroke="#6e3f24" stroke-width="3.5" stroke-linecap="round"/>
            <ellipse cx="50" cy="48" rx="19" ry="21" fill="#c48a5a"/>
            <ellipse cx="32" cy="40" rx="7" ry="4" transform="rotate(-25 32 40)" fill="#c48a5a"/>
            <ellipse cx="68" cy="40" rx="7" ry="4" transform="rotate(25 68 40)" fill="#c48a5a"/>
            <ellipse cx="50" cy="56" rx="12" ry="9" fill="#f0d3b4"/>
            <circle cx="43" cy="44" r="2.3" fill="#2b1414"/>
            <circle cx="57" cy="44" r="2.3" fill="#2b1414"/>
            <circle cx="50" cy="54" r="5" fill="#d93848"/>
        `
    },
    11: {
        theme: "plum",
        numPos: "tr",
        svg: `
            <rect x="22" y="48" width="52" height="36" rx="4" fill="#b87140"/>
            <polygon points="15,50 48,22 81,50" fill="#8f4c24"/>
            <path d="M15 50 L48 22 L81 50" stroke="#fdf6ec" stroke-width="6" stroke-linecap="round" stroke-linejoin="round" fill="none"/>
            <path d="M40 84 L40 64 C40 58, 56 58, 56 64 L56 84 Z" fill="#6b2d1b"/>
            <circle cx="31" cy="62" r="4.5" fill="#f7d060"/>
            <circle cx="65" cy="62" r="4.5" fill="#f7d060"/>
            <path d="M48 39 C48 36, 43 36, 43 39.5 C43 42.5, 48 45, 48 45 C48 45, 53 42.5, 53 39.5 C53 36, 48 36, 48 39 Z" fill="#f27999"/>
        `
    },
    12: {
        theme: "wine",
        numPos: "tc",
        svg: `
            <path d="M36 32 Q50 18 64 32" stroke="#fdf6ec" stroke-width="2" fill="none" stroke-dasharray="3 3"/>
            <g transform="rotate(-12 34 62)">
                <rect x="22" y="42" width="24" height="34" rx="12" fill="#e86f51"/>
                <rect x="42" y="54" width="10" height="13" rx="5" fill="#e86f51"/>
                <rect x="20" y="40" width="28" height="8" rx="4" fill="#fdf6ec"/>
            </g>
            <g transform="rotate(12 66 62)">
                <rect x="54" y="42" width="24" height="34" rx="12" fill="#e86f51"/>
                <rect x="48" y="54" width="10" height="13" rx="5" fill="#e86f51"/>
                <rect x="52" y="40" width="28" height="8" rx="4" fill="#fdf6ec"/>
            </g>
        `
    },
    13: {
        theme: "cocoa",
        numPos: "bl",
        svg: `
            <g transform="rotate(-10 52 50)">
                <path d="M52 16 L74 72 C75 76, 72 79, 68 79 L36 79 C32 79, 29 76, 30 72 Z" fill="#f7e8cc"/>
                <circle cx="48" cy="40" r="3" fill="#e6495c"/>
                <circle cx="58" cy="52" r="3" fill="#2d7a58"/>
                <circle cx="43" cy="62" r="3" fill="#f2c45a"/>
                <circle cx="60" cy="68" r="3" fill="#f27999"/>
            </g>
        `
    },
    14: {
        theme: "cocoa",
        size: "wide",
        numPos: "tr",
        svg: `
            <path d="M32 22 L68 22 L84 44 L74 52 L68 42 L68 74 L32 74 L32 42 L26 52 L16 44 Z" fill="#b8293d"/>
            <rect x="38" y="20" width="24" height="7" rx="3" fill="#286e4c"/>
            <rect x="32" y="68" width="36" height="6" rx="2" fill="#286e4c"/>
            <path d="M50 38 C50 33, 41 33, 41 39 C41 45, 50 51, 50 51 C50 51, 59 45, 59 39 C59 33, 50 33, 50 38 Z" fill="#fdf6ec"/>
        `
    },
    15: {
        theme: "cocoa",
        size: "tall",
        numPos: "tl",
        svg: `
            <ellipse cx="54" cy="60" rx="22" ry="26" fill="#2b262b"/>
            <ellipse cx="54" cy="64" rx="14" ry="18" fill="#fdf6ec"/>
            <circle cx="48" cy="52" r="2.2" fill="#2b262b"/>
            <circle cx="60" cy="52" r="2.2" fill="#2b262b"/>
            <polygon points="50,56 58,56 54,62" fill="#f29f38"/>
            <path d="M39 40 C44 24, 62 24, 67 40 Z" fill="#d93848"/>
            <rect x="37" y="38" width="32" height="6" rx="3" fill="#fdf6ec"/>
            <circle cx="66" cy="27" r="4.5" fill="#fdf6ec"/>
            <ellipse cx="46" cy="85" rx="6" ry="3.5" fill="#f29f38"/>
            <ellipse cx="62" cy="85" rx="6" ry="3.5" fill="#f29f38"/>
        `
    },
    16: {
        theme: "rose",
        numPos: "br",
        svg: `
            <circle cx="46" cy="46" r="28" fill="#d8f0f2" stroke="#fdf6ec" stroke-width="3"/>
            <rect x="26" y="70" width="40" height="13" rx="4" fill="#821829"/>
            <path d="M46 41 C46 35, 36 35, 36 42 C36 48, 46 55, 46 55 C46 55, 56 48, 56 42 C56 35, 46 35, 46 41 Z" fill="#e6495c"/>
            <circle cx="34" cy="34" r="2" fill="#ffffff"/>
            <circle cx="58" cy="38" r="2" fill="#ffffff"/>
            <circle cx="38" cy="56" r="1.8" fill="#ffffff"/>
        `
    },
    17: {
        theme: "rose",
        numPos: "ml",
        svg: `
            <path d="M56 26 L56 14 C56 10, 66 10, 66 16" stroke="#fdf6ec" stroke-width="5" fill="none" stroke-linecap="round"/>
            <path d="M46 28 L68 28 L68 62 C68 74, 56 84, 42 84 C32 84, 28 74, 34 67 L46 58 Z" fill="#d94444"/>
            <rect x="42" y="24" width="30" height="10" rx="5" fill="#fdf6ec"/>
            <circle cx="56" cy="48" r="2.5" fill="#f7d060"/>
            <circle cx="48" cy="68" r="2.5" fill="#fdf6ec"/>
        `
    },
    18: {
        theme: "rose",
        size: "wide",
        numPos: "tr",
        svg: `
            <circle cx="46" cy="54" r="24" fill="none" stroke="#2d8a68" stroke-width="14"/>
            <circle cx="32" cy="40" r="3" fill="#e6495c"/>
            <circle cx="62" cy="46" r="3" fill="#f7d060"/>
            <circle cx="30" cy="64" r="3" fill="#f7d060"/>
            <circle cx="60" cy="68" r="3" fill="#e6495c"/>
            <path d="M46 74 L35 84 L41 68 Z" fill="#d93848"/>
            <path d="M46 74 L57 84 L51 68 Z" fill="#d93848"/>
            <circle cx="46" cy="74" r="5" fill="#e6495c"/>
        `
    },
    19: {
        theme: "pine",
        size: "big",
        numPos: "tl",
        svg: `
            <path d="M54 18 C61 28, 61 36, 54 38 C47 36, 47 28, 54 18 Z" fill="#f7d060"/>
            <path d="M54 25 C57 30, 57 35, 54 36 C51 35, 51 30, 54 25 Z" fill="#fff6d6"/>
            <rect x="42" y="40" width="24" height="40" rx="5" fill="#fdf6ec"/>
            <path d="M42 48 Q48 54 54 47 Q60 53 66 47 L66 40 L42 40 Z" fill="#f2b8c6"/>
            <rect x="34" y="78" width="40" height="7" rx="3.5" fill="#e6bf78"/>
        `
    },
    20: {
        theme: "wine",
        numPos: "br",
        svg: `
            <path d="M22 68 C26 30, 54 20, 74 42 C62 36, 56 46, 62 68 Z" fill="#d93848"/>
            <rect x="18" y="64" width="48" height="12" rx="6" fill="#fdf6ec"/>
            <circle cx="76" cy="44" r="7" fill="#fdf6ec"/>
        `
    },
    21: {
        theme: "plum",
        numPos: "bl",
        svg: `
            <g stroke="#fdf6ec" stroke-width="4" stroke-linecap="round">
                <line x1="54" y1="18" x2="54" y2="78"/>
                <line x1="24" y1="48" x2="84" y2="48"/>
                <line x1="33" y1="27" x2="75" y2="69"/>
                <line x1="75" y1="27" x2="33" y2="69"/>
            </g>
            <circle cx="54" cy="48" r="8" fill="#f2b8c6"/>
        `
    },
    22: {
        theme: "pine",
        size: "wide",
        numPos: "tr",
        svg: `
            <polygon points="28,58 68,58 62,84 34,84" fill="#d96b7c"/>
            <path d="M24 58 C24 40, 38 34, 48 34 C58 34, 72 40, 72 58 Z" fill="#fdf6ec"/>
            <circle cx="48" cy="28" r="7" fill="#e63946"/>
            <circle cx="38" cy="48" r="2.2" fill="#f7d060"/>
            <circle cx="56" cy="46" r="2.2" fill="#2d8a68"/>
            <circle cx="48" cy="52" r="2.2" fill="#f27999"/>
        `
    },
    23: {
        theme: "cocoa",
        numPos: "tl",
        svg: `
            <rect x="44" y="34" width="16" height="16" rx="2" fill="#2d7a58"/>
            <rect x="50" y="34" width="4" height="16" fill="#f7d060"/>
            <rect x="60" y="39" width="14" height="12" rx="2" fill="#f27999"/>
            <path d="M26 48 L78 48 L72 68 L34 68 C26 68, 22 58, 26 48 Z" fill="#821829"/>
            <path d="M20 76 L78 76 C84 76, 86 70, 82 66" stroke="#f7d060" stroke-width="4" fill="none" stroke-linecap="round"/>
            <line x1="40" y1="68" x2="40" y2="76" stroke="#f7d060" stroke-width="3.5"/>
            <line x1="64" y1="68" x2="64" y2="76" stroke="#f7d060" stroke-width="3.5"/>
        `
    },
    24: {
        theme: "wine",
        size: "tall",
        numPos: "bc",
        svg: `
            <g transform="rotate(-12 38 48)">
                <path d="M30 26 L46 26 L44 46 C44 51, 32 51, 32 46 Z" fill="#f7e3a1"/>
                <line x1="38" y1="50" x2="38" y2="68" stroke="#fdf6ec" stroke-width="3"/>
                <line x1="31" y1="68" x2="45" y2="68" stroke="#fdf6ec" stroke-width="3" stroke-linecap="round"/>
            </g>
            <g transform="rotate(12 62 48)">
                <path d="M54 26 L70 26 L68 46 C68 51, 56 51, 56 46 Z" fill="#f7e3a1"/>
                <line x1="62" y1="50" x2="62" y2="68" stroke="#fdf6ec" stroke-width="3"/>
                <line x1="55" y1="68" x2="69" y2="68" stroke="#fdf6ec" stroke-width="3" stroke-linecap="round"/>
            </g>
            <path d="M50 18 C50 14, 44 14, 44 18.5 C44 22, 50 25, 50 25 C50 25, 56 22, 56 18.5 C56 14, 50 14, 50 18 Z" fill="#f2b8c6"/>
        `
    },
    25: {
        theme: "wine",
        size: "big",
        numPos: "br",
        svg: `
            <polygon points="50,18 60,39 83,42 66,58 70,81 50,70 30,81 34,58 17,42 40,39" fill="#f7d57c" stroke="#f7d57c" stroke-width="6" stroke-linejoin="round"/>
            <path d="M38 30 C46 10, 68 12, 74 30 Z" fill="#d93848"/>
            <rect x="35" y="28" width="40" height="8" rx="4" fill="#fdf6ec"/>
            <circle cx="75" cy="20" r="5" fill="#fdf6ec"/>
            <circle cx="42" cy="52" r="2.8" fill="#36171c"/>
            <circle cx="58" cy="52" r="2.8" fill="#36171c"/>
            <path d="M44 60 Q50 66 56 60" stroke="#36171c" stroke-width="2.8" fill="none" stroke-linecap="round"/>
            <circle cx="36" cy="57" r="3" fill="#f28ca6" opacity="0.7"/>
            <circle cx="64" cy="57" r="3" fill="#f28ca6" opacity="0.7"/>
        `
    }
};
