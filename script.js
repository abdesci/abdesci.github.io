// Démonstration du polymorphisme : montre la méthode decrire() exécutée pour la voiture choisie.
const methods = [
  {
    "file": "Voiture.java",
    "code": "<b>public</b> String decrire() {\n    <b>return</b> marque + <i>\" roule à \"</i>\n        + vitesse + <i>\" km/h\"</i>;\n}"
  },
  {
    "file": "VoitureElectrique.java",
    "code": "@Override\n<b>public</b> String decrire() {\n    <b>return</b> <b>super</b>.decrire()\n        + <i>\" (autonomie : \"</i>\n        + autonomie + <i>\" km)\"</i>;\n}"
  },
  {
    "file": "VoitureSport.java",
    "code": "@Override\n<b>public</b> String decrire() {\n    <b>return</b> <b>super</b>.decrire()\n        + <i>\" ( \"</i> + chevaux + <i>\" ch)\"</i>;\n}"
  }
];

const buttons = document.querySelectorAll('.cars button');
const lines = document.querySelectorAll('#out span');

buttons.forEach((button, index) => {
  button.addEventListener('click', () => {
    buttons.forEach((b, i) => b.setAttribute('aria-pressed', String(i === index)));
    lines.forEach((line, i) => line.classList.toggle('on', i === index));
    document.getElementById('fname').textContent = methods[index].file;
    document.getElementById('method').innerHTML = methods[index].code;
  });
});
