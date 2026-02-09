let pisteet = 0;
let perKlikkaus = 1;
let automaattiMaara = 0;
let automaattiHinta = 50;
let klikPäivitysHinta = 10;

const ePisteet = document.getElementById("pisteet");
const ePizza = document.getElementById("pizza");
const eHinta = document.getElementById("hinta");
const eMaara = document.getElementById("maara");

function tallenna() {
localStorage.setItem("pisteet", pisteet);
localStorage.setItem("automaattiMaara", automaattiMaara);
localStorage.setItem("automaattiHinta", automaattiHinta);
localStorage.setItem("perKlikkaus", perKlikkaus);
localStorage.setItem("klikPäivitysHinta", klikPäivitysHinta);
}

function lataa() {
pisteet = Number(localStorage.getItem("pisteet")) || 0;
automaattiMaara = Number(localStorage.getItem("automaattiMaara")) || 0;
automaattiHinta = Number(localStorage.getItem("automaattiHinta")) || 50;
perKlikkaus = Number(localStorage.getItem("perKlikkaus")) || 1;
klikPäivitysHinta = Number(localStorage.getItem("klikPäivitysHinta")) || 10;
paivitaUI();
}

ePizza.onclick = () => {
pisteet += perKlikkaus;
paivitaUI();
tallenna();
};

document.getElementById("osta-automaatti").onclick = () => {
if (pisteet >= automaattiHinta) {
pisteet -= automaattiHinta;
automaattiMaara++;
automaattiHinta = Math.ceil(automaattiHinta * 1.2);
paivitaUI();
tallenna();
}
};

document.getElementById("osta-voima").onclick = () => {
if (pisteet >= klikPäivitysHinta) {
pisteet -= klikPäivitysHinta;
perKlikkaus++;
klikPäivitysHinta = Math.ceil(klikPäivitysHinta * 1.4);
paivitaUI();
tallenna();
}
};

setInterval(() => {
if (automaattiMaara > 0) {
pisteet += automaattiMaara * 2;
paivitaUI();
tallenna();
}
}, 1000);


function paivitaUI() {
ePisteet.textContent = Math.floor(pisteet);
eHinta.textContent = automaattiHinta;
eMaara.textContent = automaattiMaara;
document.getElementById("voima-hinta").textContent = klikPäivitysHinta;
document.getElementById("voima-maara").textContent = perKlikkaus;
}


lataa();