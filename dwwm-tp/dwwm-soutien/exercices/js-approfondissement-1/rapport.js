// Part 2 - this code works, but it is badly written (README.md, "Partie 2").
// Rewrite it without changing what it returns.

export function weekReport(visits, city) {
  var total = 0;
  var days = [];
  for (var i = 0; i < visits.length; i++) {
    if (visits[i].city == city) {
      total = total + visits[i].visitors;
    }
  }
  for (var j = 0; j < visits.length; j++) {
    if (visits[j].city == city) {
      days.push(visits[j].day);
    }
  }
  var label = '';
  if (total == 0) {
    label = 'Aucune visite à ' + city;
  } else {
    label = city + ' : ' + total + ' visiteurs (' + days.join(', ') + ')';
  }
  return label;
}
