// Mátyás Zsuzsa-Krisztina - Webprogramozás - SZOFT I/K. - 2025.12.18.


// 1. feladat

let szam = parseInt ( prompt ( "Adj meg egy számot:" ));

let elojel;

if ( szam > 0 ) {
    elojel = "pozitív";
} else if ( szam < 0 ) {
    elojel = "negatív";
} else {
    elojel = "nulla";
}

let pari;

if ( szam % 2 === 0 ) {
    pari = "páros";
} else {
    pari = "páratlan";
}

console.log( `A megadott szám ${elojel} és ${pari}.` );

// 2. feladat

let szamok = [ 8, 13, 17, 19, 33 ];

let osszeg = 0;

for ( let i = 0; i < szamok.length; i++ ) {
    osszeg += szamok[i];
}

let atlag = osszeg / szamok.length;

console.log( "Összeg:", osszeg );
console.log( "Átlag:", atlag );

// 3. feladat

function bevitel() {

    let nev = document.getElementById( "nev" ).value;

    let uzenet = document.getElementById( "uzenet" );

    if ( nev === "" ) {
    
        uzenet.textContent = " Kérlek, adj meg egy nevet! ";
     
    } else {

        uzenet.textContent = `Szia, ${nev}! Üdv az oldalon!`;
     
    }
}