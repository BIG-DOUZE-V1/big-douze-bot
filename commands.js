const commands = {
  menu: "📋 Voici le menu de BÏG DØUZE BOT.",
  ai: "🤖 Intelligence artificielle bientôt disponible.",
  sticker: "🎨 Commande de création de stickers.",
  play: "🎵 Recherche musicale bientôt disponible.",
  quiz: "🎮 Prépare-toi pour un quiz !",
  joke: "😂 Une blague arrive bientôt.",
  translate: "🌍 Traduction bientôt disponible.",
  info: "👑 BÏG DØUZE BOT V1.0.0",
  help: "ℹ️ Tape .menu pour afficher les commandes."
};

function executeCommand(command) {
  return commands[command] || "❌ Commande inconnue. Tape .menu";
}

module.exports = { executeCommand, commands };
