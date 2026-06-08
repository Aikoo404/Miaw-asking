const noTexts = [
  "Noooo",
  "Noooo bebeeee",
  "Bebe yakin??",
  "Bebe jahatt",
  "Bebe udahh ga miaww agii??",
  "Jahat jahatt jahattt!!",
  "Aku bencii bebee!!!!",
  ];
  
let noClickCount = 0;
const screen1 = document.getElementById ("screen-1")
const screen2 = document.getElementById ("screen-2")
const yesBtn = document.getElementById ("yes-btn")
const noBtn = document.getElementById ("no-btn")
const questionText = document.getElementById ("question-text")
const answerText =document.getElementById ("answer-text")
const screen3 = document.getElementById("screen-3")
const retryBtn = document.getElementById("retry-btn")

noBtn.addEventListener("click", function() {
  noClickCount++;

  if (noClickCount < noTexts.length) {
    noBtn.textContent = noTexts[noClickCount];
  }

  yesBtn.style.transform = `scale(${1 + noClickCount * 0.4})`;
  yesBtn.style.transition = "transform 0.3s ease";
  noBtn.style.transform = `translateX(${noClickCount * 15}px)`;
noBtn.style.transition = "transform 0.3s ease";
});

noBtn.addEventListener("click", function() {
  noClickCount++;

  if (noClickCount < noTexts.length) {
    noBtn.textContent = noTexts[noClickCount];
    noBtn.style.transform = `translateX(${noClickCount * 15}px)`;
    noBtn.style.transition = "transform 0.3s ease";
    yesBtn.style.transform = `scale(${1 + noClickCount * 0.4})`;
    yesBtn.style.transition = "transform 0.3s ease";
  } else {
    screen1.style.display = "none";
    screen3.style.display = "flex";
  }
});

retryBtn.addEventListener("click", function() {
  screen3.style.display = "none";
  screen1.style.display = "flex";
  noClickCount = 0;
  noBtn.textContent = "No";
  noBtn.style.transform = "translateX(0)";
  yesBtn.style.transform = "scale(1)";
});

yesBtn.addEventListener("click", function() {
  screen1.style.display = "none";
  screen2.style.display = "flex";
});