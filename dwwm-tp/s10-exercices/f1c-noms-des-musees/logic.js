export async function loadNames(url){
// fetch demande l'adresse; await attend la reponse
const response = await fetch(url);
// reponse pas ok : null
if(!response.ok){
    return null;
}
// json() transforme la reponse en objets Javascript
const result = await response.json();
// map : le nom de chaque musee
return result.data.map((museum)=> museum.Nom_officiel);
}