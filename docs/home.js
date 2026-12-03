"use strict";

const copy = {
  da: {
    brand: "Arktisdetektiver",
    title: "Hvad kan du få øje på fra luften?",
    intro: "Lær at se forskel på hvaler, sæler og hvalrosser. Prøv så at finde dem på rigtige flyfotos.",
    practice: "Øv dig",
    practiceDesc: "Find dyrene i tegnede billeder, og få en ledetråd, hvis du går i stå.",
    practiceAction: "Start øvelsen",
    real: "Rigtige observationer",
    realDesc: "Undersøg flyfotos fra en arktisk dyretælling. Kan du finde noget, andre har overset?",
    realAction: "Undersøg flyfotos",
    institute: "Grønlands Naturinstitut",
    field: "Åbn undersøgelsesrunden med deltagerkode",
  },
  en: {
    brand: "Arctic Detectives",
    title: "What can you spot from the air?",
    intro: "Learn to tell whales, seals and walruses apart. Then try finding them in real aerial photos.",
    practice: "Practice",
    practiceDesc: "Find the animals in illustrated scenes and get a clue if you’re stuck.",
    practiceAction: "Start practice",
    real: "Real observations",
    realDesc: "Search aerial survey photos from the Arctic. Can you find something others missed?",
    realAction: "Explore real photos",
    institute: "Greenland Institute of Natural Resources",
    field: "Open the field round with a participant code",
  },
};

const key = "arctic.pages.language";
const supported = ["da", "en", "kl"];
let lang = "da";
try {
  const stored = JSON.parse(localStorage.getItem(key));
  if (supported.includes(stored)) lang = stored;
} catch {}
const requestedLanguage = new URLSearchParams(location.search).get("lang");
if (supported.includes(requestedLanguage)) {
  lang = requestedLanguage;
  try { localStorage.setItem(key, JSON.stringify(lang)); } catch {}
}
const language = document.getElementById("language");
function render() {
  // This page has not yet been translated to Kalaallisut. Keep its Danish copy
  // while retaining the choice for the translated photo workspace.
  const displayedLanguage = lang === "kl" ? "da" : lang;
  document.documentElement.lang = displayedLanguage;
  document.title = copy[displayedLanguage].brand;
  language.value = lang;
  document.getElementById("language-note").hidden = lang !== "kl";
  document.querySelectorAll("[data-copy]").forEach(element => {
    element.textContent = copy[displayedLanguage][element.dataset.copy];
  });
}
language.addEventListener("change", () => {
  if (!supported.includes(language.value)) return;
  lang = language.value;
  try { localStorage.setItem(key, JSON.stringify(lang)); } catch {}
  const url = new URL(location.href);
  if (url.searchParams.has("lang")) {
    url.searchParams.set("lang", lang);
    history.replaceState(null, "", url);
  }
  render();
});
render();
