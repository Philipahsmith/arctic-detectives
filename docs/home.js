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
let lang = "da";
try { lang = JSON.parse(localStorage.getItem(key)) === "en" ? "en" : "da"; } catch {}
const language = document.getElementById("language");
function render() {
  document.documentElement.lang = lang;
  document.title = copy[lang].brand;
  language.textContent = lang === "da" ? "English" : "Dansk";
  document.querySelectorAll("[data-copy]").forEach(element => {
    element.textContent = copy[lang][element.dataset.copy];
  });
}
language.addEventListener("click", () => {
  lang = lang === "da" ? "en" : "da";
  try { localStorage.setItem(key, JSON.stringify(lang)); } catch {}
  render();
});
render();
