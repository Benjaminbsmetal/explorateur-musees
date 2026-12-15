// Live coding (60 min, sans IA, sans internet). Aide-mémoire papier autorisé.
// Lancez les tests aussi souvent que vous voulez : npx vitest run agenda.test.js
// (ou npx vitest agenda.test.js pour relancer à chaque enregistrement).
// Un agenda d'événements culturels. Trois parties, indépendantes : faites-les dans l'ordre que vous voulez.
// Une quatrième partie, en bonus, à la fin du fichier (tests : npx vitest run agenda.bonus.test.js).

// Partie 1 - parseEvent(raw) vérifie une ligne brute et renvoie un résultat.
// raw ressemble à : { title: ' Nuit des musées ', date: '2027-05-15', city: 'Rennes', price: 0 }
// - raw doit être un objet (pas null) ;
// - title : chaîne non vide une fois les espaces retirés ; on garde la version sans espaces autour ;
// - date : chaîne au format AAAA-MM-JJ, vérifiée avec isIsoDate (fournie ci-dessous) ;
// - city : chaîne ;
// - price : nombre supérieur ou égal à 0 ; absent (undefined ou null) : 0.
// Si tout est bon : renvoie { ok: true, event: { title, date, city, price } } (un NOUVEL objet).
// Sinon : renvoie { ok: false, message } ; le message est clair et nomme le champ en cause
// (il contient le mot titre, date, ville ou prix). Exemple : { ok: false, message: 'Le prix doit être un nombre positif.' }
// La fonction ne lance jamais d'erreur.

// Provided - you do not need to change this function. Use it in part 1.
// isIsoDate('2027-05-15') renvoie true ; isIsoDate('15/05/2027') renvoie false.
// It only checks the shape YYYY-MM-DD: 4 digits, a dash, 2 digits, a dash, 2 digits.
export function isIsoDate(text) {
  if (typeof text !== 'string') {
    return false;
  }

  const parts = text.split('-');
  if (parts.length !== 3) {
    return false;
  }

  const [year, month, day] = parts;
  const onlyDigits = (part) => part !== ''
    && [...part].every((char) => '0123456789'.includes(char));

  return year.length === 4 && month.length === 2 && day.length === 2
    && onlyDigits(year) && onlyDigits(month) && onlyDigits(day);
}
export function parseEvent(raw) {
  if (typeof raw !== 'object' || raw === null || Array.isArray(raw)) {
    return { ok: false, message: 'La ligne doit être un objet.' };
  }

  if (typeof raw.title !== 'string' || raw.title.trim() === '') {
    return { ok: false, message: 'Le titre est obligatoire.' };
  }

  if (!isIsoDate(raw.date)) {
    return { ok: false, message: 'La date doit être au format AAAA-MM-JJ.' };
  }

  if (typeof raw.city !== 'string') {
    return { ok: false, message: 'La ville est obligatoire.' };
  }

  let price = raw.price;
  if (price === undefined || price === null) {
    price = 0;
  }

  if (typeof price !== 'number' || !Number.isFinite(price) || price < 0) {
    return { ok: false, message: 'Le prix doit être un nombre positif.' };
  }
  return {
    ok: true,
    event: {
      title: raw.title.trim(),
      date: raw.date,
      city: raw.city,
      price,
    },
  };
}
// Partie 2 - un agenda est un objet simple : { events: [...] }, les événements dans l'ordre d'ajout.
// Un événement ressemble à : { title: 'Concert', date: '2026-12-20', city: 'Rennes', price: 15 }
// Ce module exporte les fonctions qui le manipulent :
// - createAgenda() : renvoie un NOUVEL agenda vide, { events: [] } ; deux agendas créés sont indépendants ;
// - addEvent(agenda, event) : ajoute un événement à la fin de agenda.events ; renvoie le nombre d'événements ;
// - upcoming(agenda, fromDate) : les événements dont la date est >= fromDate ('AAAA-MM-JJ'), triés par date
//   croissante (avec byDate, fournie ci-dessous) ; renvoie un nouveau tableau (agenda.events n'est pas modifié) ;
// - inCity(agenda, city) : les événements de cette ville, sans tenir compte des majuscules.
// Provided - you do not need to change this function. Use it in part 2, with toSorted.
// byDate(a, b) compares two events by date: a negative number when a comes first.
// Example: [...].toSorted(byDate) sorts events from the oldest date to the newest.
export function byDate(a, b) {
  return a.date.localeCompare(b.date);
}

export function createAgenda() {
  return { events: [] };
}

export function addEvent(agenda, event) {
  agenda.events.push(event);
  return agenda.events.length;
}

export function upcoming(agenda, fromDate) {
  return agenda.events
    .filter((event) => event.date >= fromDate)
    .toSorted(byDate);
}

export function inCity(agenda, city) {
  return agenda.events.filter(
    (event) => event.city.toLowerCase() === city.toLowerCase(),
  );
}

export function summarize(events) {
  return {
    total: events.length,
    free: events.filter((event) => event.price === 0).length,
    cities: [...new Set(events.map((event) => event.city))]
      .sort((a, b) => a.localeCompare(b)),
  };
}

// Partie 4 (bonus) - loadAgenda(load) : load est une fonction qui renvoie une promesse de lignes brutes.
// - attendez les lignes avec await, dans un try / catch ;
// - chaque ligne valide (parseEvent) est ajoutée à un nouvel agenda (createAgenda) ; les lignes invalides sont comptées ;
// - renvoie { agenda, rejected } (rejected : nombre de lignes invalides) ;
// - si load échoue : renvoie { agenda: null, message: 'Agenda indisponible. Rechargez la page.' }
export async function loadAgenda(load) {
  try {
    const rows = await load();
    const agenda = createAgenda();
    let rejected = 0;

    for (const raw of rows) {
      const result = parseEvent(raw);

      if (result.ok) {
        addEvent(agenda, result.event);
      } else {
        rejected++;
      }
    }

    return { agenda, rejected };
  } catch {
    return {
      agenda: null,
      message: 'Agenda indisponible. Rechargez la page.',
    };
  }
}