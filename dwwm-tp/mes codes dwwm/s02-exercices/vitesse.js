const speed = Number(process.arg[2]);

if (Number.isNaN( speed)) {
    console.log('Vitesse Invalide')
} else if (speed > 50) {
    console.log("Trop vite");
} else {
    console.log('vitesse correcte');
}