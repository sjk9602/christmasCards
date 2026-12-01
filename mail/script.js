// WORKSHOP: IMAGES | Change image filenames and image paths used by this project.
// WORKSHOP: TEXT | Edit the messages, labels, prompts, and other words shown to visitors.
const screens = {
  gift: document.getElementById("giftScreen"),
  scrapbook: document.getElementById("scrapbookScreen"),
  memories: document.getElementById("memoriesScreen"),
  notes: document.getElementById("notesScreen"),
  cake: document.getElementById("cakeScreen"),
  final: document.getElementById("finalScreen")
};
// WORKSHOP: INTERACTIONS | Customize button actions, navigation, popups, animations, and other behavior.
function showScreen(name) {
  Object.values(screens).forEach(screen => screen.classList.remove("active"));
  screens[name].classList.add("active");
  window.scrollTo({ top: 0, behavior: "smooth" });
}
document.getElementById("openGift").addEventListener("click", () => showScreen("scrapbook"));
document.getElementById("toMemories").addEventListener("click", () => showScreen("memories"));
document.getElementById("toNotes").addEventListener("click", () => showScreen("notes"));
document.getElementById("toCake").addEventListener("click", () => showScreen("cake"));
document.getElementById("toFinal").addEventListener("click", () => showScreen("final"));
document.getElementById("backToGift").addEventListener("click", () => {
  document.querySelectorAll(".candle").forEach(c => c.classList.remove("out"));
  document.getElementById("toFinal").disabled = true;
  document.getElementById("cakeInstruction").textContent = "Tap each candle to send a Christmas wish into the world!";
  document.getElementById("wishMessage").textContent = "Close your eyes and think of a Christmas wish...";
  showScreen("gift");
});

// Recipient's own notes are stored locally in this browser.
const noteInput = document.getElementById("noteInput");
const savedNotes = document.getElementById("savedNotes");
const emptyNotes = document.getElementById("emptyNotes");
const notesHint = document.getElementById("notesHint");
let notes = [];
try { notes = JSON.parse(localStorage.getItem("christmasGiftNotes") || "[]"); } catch { notes = []; }
function saveNotes() {
  try { localStorage.setItem("christmasGiftNotes", JSON.stringify(notes)); }
  catch { notesHint.textContent = "Notes will remain visible until you close this page."; }
}
function renderNotes() {
  savedNotes.querySelectorAll(".saved-note").forEach(item => item.remove());
  emptyNotes.hidden = notes.length > 0;
  notes.forEach((note, index) => {
    const card = document.createElement("article"); card.className = "saved-note";
    const content = document.createElement("p"); content.textContent = note;
    const remove = document.createElement("button"); remove.className = "remove-note"; remove.type = "button"; remove.textContent = "Remove";
    remove.addEventListener("click", () => { notes.splice(index, 1); saveNotes(); renderNotes(); });
    card.append(content, remove); savedNotes.append(card);
  });
}
document.getElementById("addNote").addEventListener("click", () => {
  const value = noteInput.value.trim();
  if (!value) { notesHint.textContent = "Write a little something first ♡"; noteInput.focus(); return; }
  notes.push(value); saveNotes(); renderNotes(); noteInput.value = ""; notesHint.textContent = "Your note has been saved ♡";
});
renderNotes();

const candles = [...document.querySelectorAll(".candle")];
candles.forEach(candle => candle.addEventListener("click", () => {
  candle.classList.add("out");
  if (candles.every(c => c.classList.contains("out"))) {
    document.getElementById("cakeInstruction").textContent = "Your Christmas wishes are on their way! ✨";
    document.getElementById("wishMessage").textContent = "May all your Christmas wishes come true. ♡";
    document.getElementById("toFinal").disabled = false;
  }
}));

// WORKSHOP: MEDIA | Update audio/video playback behavior here when the project uses media controls.
