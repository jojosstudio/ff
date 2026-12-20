// Kategorien definieren - hier kannst du neue Kategorien hinzufügen oder entfernen
const blogCategories = [
  { id: 'einsatz', name: 'Einsätze', icon: 'fa-fire-extinguisher' },
  { id: 'uebung', name: 'Übungen', icon: 'fa-graduation-cap' },
  { id: 'event', name: 'Events', icon: 'fa-users' }
];

// Kategorienamen-Mapping für Anzeige
const categoryNames = {};
blogCategories.forEach(cat => {
  categoryNames[cat.id] = cat.name;
});

// Autoren definieren - hier kannst du Autoren hinzufügen oder entfernen
const blogAuthors = [
  { id: 1, name: 'Julien Joel Sperling', role: 'Webmaster', avatar: 'https://ui-avatars.com/api/?name=Julien+Sperling&background=E62B1E&color=fff' },
  { id: 2, name: 'Zugführer', role: 'Zugführer', avatar: 'https://ui-avatars.com/api/?name=Zugf%C3%BChrer&background=E62B1E&color=fff' },
  { id: 3, name: 'Pressewart', role: 'Pressewart', avatar: 'https://ui-avatars.com/api/?name=Pressewart&background=E62B1E&color=fff' }
];

// Autoren-Mapping für Anzeige
const authorNames = {};
blogAuthors.forEach(author => {
  authorNames[author.id] = author.name;
});

// Beispielbeiträge am 19.12.2026 entfernt – hier nur echte, freigegebene Beiträge eintragen.
const blogPosts = [];
