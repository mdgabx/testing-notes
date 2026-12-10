interface FlashCard {
  questionText: string;
  questionAnswer: string;
}

let currentCards: FlashCard[] = [];

const flashcardEl = document.querySelector("#flashcard") as HTMLElement;

flashcardEl.addEventListener("click", () => {
  flashcardEl.classList.add("flipped");
});