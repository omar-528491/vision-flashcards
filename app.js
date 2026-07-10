const state = {
  cards: [],
  currentIndex: 0,
  showingAnswer: false,
  marked: false,
  rememberedCount: 0,
  forgotCount: 0,
};

const progressEl = document.getElementById("progress");
const cardEl = document.getElementById("card");
const cardLabelEl = document.getElementById("card-label");
const cardTextEl = document.getElementById("card-text");
const controlsEl = document.getElementById("controls");
const showAnswerBtn = document.getElementById("show-answer-btn");
const markButtonsEl = document.getElementById("mark-buttons");
const rememberedBtn = document.getElementById("remembered-btn");
const forgotBtn = document.getElementById("forgot-btn");
const nextBtn = document.getElementById("next-btn");
const resultsEl = document.getElementById("results");
const rememberedCountEl = document.getElementById("remembered-count");
const forgotCountEl = document.getElementById("forgot-count");

function currentCard() {
  return state.cards[state.currentIndex];
}

function revealAnswer() {
  state.showingAnswer = true;
  render();
}

function markCard(remembered) {
  if (remembered) {
    state.rememberedCount += 1;
  } else {
    state.forgotCount += 1;
  }
  state.marked = true;
  showAnswerBtn.classList.add("hidden");
  markButtonsEl.classList.add("hidden");
  nextBtn.classList.remove("hidden");
}

function goToNextCard() {
  if (state.currentIndex < state.cards.length - 1) {
    state.currentIndex += 1;
    state.showingAnswer = false;
    state.marked = false
    render();
  } else {
    showResults();
  }
}

function showResults() {
  controlsEl.classList.add("hidden");
  cardEl.classList.add("hidden");
  progressEl.classList.add("hidden");
  resultsEl.classList.remove("hidden");
  rememberedCountEl.textContent = state.rememberedCount;
  forgotCountEl.textContent = state.forgotCount;
}

function render() {
  const card = currentCard();
  progressEl.textContent = `Card ${state.currentIndex + 1} of ${state.cards.length}`;

  if (state.showingAnswer) {
    cardLabelEl.textContent = "Answer";
    cardTextEl.textContent = card.answer;
    showAnswerBtn.classList.add("hidden");
    markButtonsEl.classList.remove("hidden");
  } else {
    cardLabelEl.textContent = "Question";
    cardTextEl.textContent = card.question;
    showAnswerBtn.classList.remove("hidden");
    markButtonsEl.classList.add("hidden");
  }

  nextBtn.classList.add("hidden");
}


function shuffle(array) {
  const result = [...array];
  for (let i  = result.length -1 ; i > 0 ; i--) {
    const j = Math.floor(Math.random()* (i + 1));
    [result[i], result [j]] = [result[j], result[i]];
  }
  return result;
}

cardEl.addEventListener("click", () => {
  const hasTextSelected = window.getSelection().toString().length >0; 
  if (hasTextSelected) return;
  revealAnswer();
});
showAnswerBtn.addEventListener("click", revealAnswer);
rememberedBtn.addEventListener("click", () => markCard(true));
forgotBtn.addEventListener("click", () => markCard(false));
nextBtn.addEventListener("click", goToNextCard);

document.addEventListener("keydown", (e) => {
  if (e.key === " "){
    e.preventDefault();
    if (!state.showingAnswer) {
      revealAnswer();
    } else if (state.marked) {
      goToNextCard();
    }
  } else if (e.key.toLowerCase() === "r" && state.showingAnswer && !state.marked) {
    markCard(true);
  } else if (e.key.toLocaleLowerCase() === "f" && state.showingAnswer && !state.marked){
    markCard(false)
    }
});

fetch("cards.json")
  .then((response) => response.json())
  .then((cards) => {
    state.cards = shuffle(cards);
    render();
  });
 