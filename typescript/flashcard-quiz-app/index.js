"use strict";
// const defaultValue: FlashCard = {
//   questionText: "Hello",
//   questionAnswer: "World"
// }
let currentCards = [];
const flashcardEl = document.querySelector("#flashcard");
const questionCard = document.querySelector(".front-card");
const answerCard = document.querySelector(".back-card");
const entryForm = document.getElementById("entry-form");
const errorMsg = document.getElementById("error-message");
const frontTextArea = document.getElementById("front-text");
const backTextArea = document.getElementById("back-text");
flashcardEl.addEventListener("click", () => {
    flashcardEl.classList.toggle("flipped");
});
// questionCard.textContent = currentCards[0].questionText;
// answerCard.textContent = currentCards[0].questionAnswer;
// create card
entryForm.addEventListener("submit", (e) => {
    e.preventDefault();
    if (!frontTextArea.value) {
        errorMsg.innerText = "⚠ Front text cannot be empty.";
        return;
    }
    if (!backTextArea.value) {
        errorMsg.innerText = "⚠ Back text cannot be empty.";
        return;
    }
    currentCards.push({
        questionText: frontTextArea.value,
        questionAnswer: backTextArea.value
    });
    resetForm();
    generateCardList(currentCards); // generate card list;
    // set the flashcard from the latest push task;
    questionCard.textContent = currentCards[currentCards.length - 1].questionText;
    answerCard.textContent = currentCards[currentCards.length - 1].questionAnswer;
});
const generateCardList = (cards) => {
    const cardsList = document.getElementById("cards-list");
    cardsList.innerHTML = cards.map((card) => (`<button type="button" class="btn">${card.questionText}</button>`)).join("");
};
const resetForm = () => {
    errorMsg.innerText = "";
    frontTextArea.value = "";
    backTextArea.value = "";
};
