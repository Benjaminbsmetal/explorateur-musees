// Page blanche du jeudi : une liste a partir d'un tableau.
// La consigne est dans CONSIGNE.md. Ecrivez votre code sous le tableau.

const names = [
  'musée des beaux-arts',
  'musée de la Marine',
  'écomusée des monts d\'Arrée',
  'musée de Pont-Aven',
  'musée départemental breton',
];

const resume = document.querySelector('#resume');
resume.textContent = `${names.length} musées`;

const liste = document.querySelector('#liste');

names.forEach((name) => {
  const li = document.createElement('li');
  li.textContent = name;
  liste.append(li);
});