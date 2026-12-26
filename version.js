/* Version de l'application, affichée dans Réglages. À changer en même temps que « V » dans sw.js et que « ?v= » dans index.html (contrôlé par tests/donnees.js). */
const APP_V={n:'110',d:'26 décembre 2026'};
/* nom affiché : un point après les centaines (105 → 1.05). Le numéro interne reste un entier. */
const APP_NOM=APP_V.n.slice(0,-2)+'.'+APP_V.n.slice(-2);
