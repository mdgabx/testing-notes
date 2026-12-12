"use strict";
let currentCards = [];
let selectedIndex;
const flashcardEl = document.querySelector("#flashcard");
const questionCard = document.querySelector(".front-card");
const answerCard = document.querySelector(".back-card");
const entryForm = document.getElementById("entry-form");
const errorMsg = document.getElementById("error-message");
const frontTextArea = document.getElementById("front-text");
const backTextArea = document.getElementById("back-text");
const cardsList = document.getElementById("cards-list");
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
    selectedCard(currentCards.length - 1); // set the flashcard from the latest push task;
});
const generateCardList = (cards) => {
    cardsList.innerHTML = "";
    cards.forEach((card, index) => {
        const button = document.createElement("button");
        button.type = "button";
        button.className = "btn card-item";
        button.dataset.index = String(index);
        button.innerHTML = card.questionText;
        if (index === selectedIndex) {
            button.classList.add("selected");
        }
        cardsList.appendChild(button);
    });
};
const selectedCard = (index) => {
    selectedIndex = index;
    generateCardList(currentCards);
};
// handles selected card from card list 
cardsList.addEventListener("click", (e) => {
    const target = e.target;
    if (!(target instanceof HTMLElement))
        return;
    const button = target.closest(".card-item");
    if (!button)
        return;
    selectedCard(Number(button.dataset.index));
});
// generate flash depends on the selected card
const generateFlashCard = () => {
};
const resetForm = () => {
    errorMsg.innerText = "";
    frontTextArea.value = "";
    backTextArea.value = "";
};
