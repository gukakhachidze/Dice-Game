'user strict';

const player0Element = document.querySelector('.player--0');
const player1Element = document.querySelector('.player--1');
// პირდაპირ აიდით გამოძახება ელემენტის
const score0El = document.getElementById('score--0');
// ქუერი სელექტორი - გამოძახება ელემენტის აიდით
const score1El = document.querySelector('#score--1');
const diceElement = document.querySelector('.dice');
const btnRoll = document.querySelector('.btn--roll');
const btnNew = document.querySelector('.btn--new');
const btnHold = document.querySelector('.btn--hold');
const current0Element = document.getElementById('current--0');
const current1Element = document.getElementById('current--1');

let scores, currentScore, activePlayer, playing;

// საწყისი კონდიციები
const init = () => {
  scores = [0, 0];
  currentScore = 0;
  activePlayer = 0;
  playing = true;

  score0El.textContent = 0;
  score1El.textContent = 0;
  current0Element.textContent = 0;
  current1Element.textContent = 0;

  diceElement.classList.add('hidden');
  player0Element.classList.remove('player--winner');
  player1Element.classList.remove('player--winner');
  player0Element.classList.add('player--active');
  player1Element.classList.remove('player--active');
};

init();

const switchPlayer = function () {
  document.getElementById(`current--${activePlayer}`).textContent = 0;
  currentScore = 0;
  activePlayer = activePlayer === 0 ? 1 : 0;
  player0Element.classList.toggle('player--active');
  player1Element.classList.toggle('player--active');
};

btnRoll.addEventListener('click', function () {
  if (playing) {
    const diceRandomNumber = Math.trunc(Math.random() * 6) + 1;
    diceElement.classList.remove('hidden');
    diceElement.src = `images/dice-${diceRandomNumber}.png`;

    if (diceRandomNumber !== 1) {
      currentScore += diceRandomNumber;
      document.getElementById(`current--${activePlayer}`).textContent =
        currentScore;
    } else {
      switchPlayer();
    }
  }
});

btnHold.addEventListener('click', function () {
  if (playing) {
    // დავამატოთ მიმდინარე ქულა აქტიურ მოთამაშეს
    scores[activePlayer] += currentScore;
    document.getElementById(`score--${activePlayer}`).textContent =
      scores[activePlayer];

    // შევამოწმოთ მოთამაშის ქულა თუ არის მეტი ან ტოლი 100-ს
    // თუ კი დავამთავრებთ თამაშს.
    if (scores[activePlayer] >= 100) {
      playing = false;
      diceElement.classList.add('hidden');
      document
        .querySelector(`.player--${activePlayer}`)
        .classList.add('player--winner');
      document
        .querySelector(`.player--${activePlayer}`)
        .classList.remove('player--active');
    } else {
      // შევცვალოთ მოთამაშე
      switchPlayer();
    }
  }
});

btnNew.addEventListener('click', init);
