const utilisateur = {
  nom: "Alice",
  preferences: null,
};

const theme = utilisateur.preferences
  ? utilisateur.preferences.theme
  : "theme-par-defaut";

console.log(theme);
