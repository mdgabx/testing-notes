interface FlashCard {
  questionText: string;
  questionAnswer: string;
}

const defaultValue: FlashCard = {
  questionText: "Hello",
  questionAnswer: "World"
}

let currentCards: FlashCard[] = [defaultValue];

const flashcardEl = document.querySelector("#flashcard") as HTMLElement;
const questionCard = document.querySelector(".front-card") as HTMLElement;
const answerCard = document.querySelector(".back-card") as HTMLElement;

flashcardEl.addEventListener("click", () => {
  flashcardEl.classList.toggle("flipped");
});

questionCard.textContent = currentCards[0].questionText;
answerCard.textContent = currentCards[0].questionAnswer;
