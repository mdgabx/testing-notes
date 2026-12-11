"use strict";
const defaultValue = {
    questionText: "Hello",
    questionAnswer: "World"
};
let currentCards = [defaultValue];
const flashcardEl = document.querySelector("#flashcard");
const questionCard = document.querySelector(".front-card");
const answerCard = document.querySelector(".back-card");
flashcardEl.addEventListener("click", () => {
    flashcardEl.classList.toggle("flipped");
});
questionCard.textContent = currentCards[0].questionText;
answerCard.textContent = currentCards[0].questionAnswer;
