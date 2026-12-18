const age = Number(process.argv[2]);

if (Number.isNaN(age)||age < 0) {
    console.log('Age Invalide')
} else if (age >= 18) {
    console.log('majeur')
} else  (age < 18) {
    console.log('mineur')
}