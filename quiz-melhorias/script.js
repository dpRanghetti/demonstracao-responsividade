const STORAGE_KEY = "senac-quiz-melhorias-v2";
const teamColors = ["#f58220", "#1672a8", "#42a62a", "#9a4db5", "#d64045", "#008c8c"];

const state = {
  teams: [],
  turn: 0,
  questionsPerTeam: 1,
  order: questions.map((_, index) => index),
  answers: Array(questions.length).fill(null),
  currentQuestion: null,
  pendingAdvance: false
};

const $ = (selector) => document.querySelector(selector);
const screens = {
  setup: $("#setup-screen"),
  board: $("#board-screen"),
  question: $("#question-screen"),
  finish: $("#finish-screen")
};

function shuffle(items) {
  const result = [...items];
  for (let index = result.length - 1; index > 0; index -= 1) {
    const randomIndex = Math.floor(Math.random() * (index + 1));
    [result[index], result[randomIndex]] = [result[randomIndex], result[index]];
  }
  return result;
}

function difficultyLabel(level) {
  if (level === "basica") return "Básica";
  if (level === "intermediaria") return "Intermediária";
  return "Avançada";
}

function answeredCount() {
  return state.order.reduce((total, index) => total + (state.answers[index] ? 1 : 0), 0);
}

function currentTeam() {
  return state.teams[state.turn];
}

function showScreen(name) {
  Object.entries(screens).forEach(([key, element]) => {
    element.classList.toggle("active", key === name);
  });
  window.scrollTo({ top: 0, behavior: "smooth" });
}

function saveGame() {
  if (state.teams.length >= 2) {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
  }
}

function clearGame() {
  localStorage.removeItem(STORAGE_KEY);
}

function escapeHtml(value) {
  return value.replace(/&/g, "&amp;").replace(/"/g, "&quot;").replace(/</g, "&lt;").replace(/>/g, "&gt;");
}

function addTeamInput(value = "") {
  const index = $("#team-inputs").children.length;
  const row = document.createElement("div");
  row.className = "team-input-row";
  row.innerHTML = `
    <span class="team-color" style="--team-color:${teamColors[index % teamColors.length]}"></span>
    <input type="text" maxlength="30" placeholder="Nome da equipe" value="${escapeHtml(value)}" aria-label="Nome da equipe">
    <button type="button" class="remove-team" aria-label="Remover equipe">×</button>
  `;
  row.querySelector("input").addEventListener("input", updateAllocationHint);
  row.querySelector(".remove-team").addEventListener("click", () => {
    if ($("#team-inputs").children.length <= 2) {
      showSetupError("O desafio precisa de pelo menos duas equipes.");
      return;
    }
    row.remove();
    updateAllocationHint();
  });
  $("#team-inputs").appendChild(row);
  updateAllocationHint();
}

function showSetupError(message) {
  $("#setup-error").textContent = message;
  $("#setup-error").hidden = false;
}

function updateAllocationHint() {
  const names = [...document.querySelectorAll("#team-inputs input")].filter((input) => input.value.trim());
  const teamCount = Math.max(2, names.length);
  const maximum = Math.floor(questions.length / teamCount);
  const input = $("#questions-per-team");
  input.max = maximum;
  if (Number(input.value) > maximum) input.value = maximum;
  const amount = Math.max(1, Number.parseInt(input.value, 10) || 1);
  $("#allocation-hint").textContent = `${teamCount} equipes × ${amount} questões = ${teamCount * amount} questões (máximo ${maximum} por equipe)`;
}

function resetSetup() {
  $("#team-inputs").innerHTML = "";
  $("#questions-per-team").value = 1;
  $("#setup-error").hidden = true;
  addTeamInput("Equipe 1");
  addTeamInput("Equipe 2");
  updateSummary();
}

function startGame(event) {
  event.preventDefault();
  $("#setup-error").hidden = true;

  const names = [...document.querySelectorAll("#team-inputs input")]
    .map((input) => input.value.trim())
    .filter(Boolean);

  if (names.length < 2) {
    showSetupError("Informe o nome de pelo menos duas equipes.");
    return;
  }

  if (new Set(names.map((name) => name.toLowerCase())).size !== names.length) {
    showSetupError("Use nomes diferentes para cada equipe.");
    return;
  }

  const questionsPerTeam = Number.parseInt($("#questions-per-team").value, 10);
  const maximum = Math.floor(questions.length / names.length);

  if (!Number.isInteger(questionsPerTeam) || questionsPerTeam < 1 || questionsPerTeam > maximum) {
    showSetupError(`Escolha entre 1 e ${maximum} questões por equipe.`);
    return;
  }

  state.teams = names.map((name, index) => ({
    name,
    score: 0,
    correct: 0,
    wrong: 0,
    color: teamColors[index % teamColors.length]
  }));

  if ($("#shuffle-teams").checked) state.teams = shuffle(state.teams);

  state.turn = 0;
  state.questionsPerTeam = questionsPerTeam;
  state.answers = Array(questions.length).fill(null);
  state.currentQuestion = null;
  state.pendingAdvance = false;

  const pool = questions.map((_, index) => index);
  state.order = ($("#shuffle-questions").checked ? shuffle(pool) : pool)
    .slice(0, questionsPerTeam * state.teams.length);

  renderBoard();
  saveGame();
  showScreen("board");
}

function updateSummary() {
  $("#team-count").textContent = state.teams.length;
  $("#answered-count").textContent = answeredCount();
  $("#remaining-count").textContent = state.order.length - answeredCount();
}

function renderRanking(target = $("#team-ranking"), final = false) {
  target.innerHTML = "";
  const teams = final
    ? [...state.teams].sort((a, b) => b.score - a.score || b.correct - a.correct)
    : state.teams;

  teams.forEach((team, index) => {
    const card = document.createElement("article");
    card.className = `team-card${!final && index === state.turn ? " current" : ""}`;
    card.style.setProperty("--team-color", team.color);
    card.innerHTML = `
      <span>${final ? `${index + 1}º lugar` : index === state.turn ? "Jogando" : "Equipe"}</span>
      <strong>${escapeHtml(team.name)}</strong>
      <b>${team.score} pts</b>
      <small>${team.correct} acerto${team.correct === 1 ? "" : "s"} · ${team.wrong} erro${team.wrong === 1 ? "" : "s"}</small>
    `;
    target.appendChild(card);
  });
}

function renderBoard() {
  if (!state.teams.length) {
    showScreen("setup");
    return;
  }

  $("#current-team-name").textContent = currentTeam().name;
  $("#turn-banner").style.setProperty("--team-color", currentTeam().color);
  renderRanking();

  const grid = $("#question-grid");
  grid.innerHTML = "";

  state.order.forEach((questionIndex, position) => {
    const question = questions[questionIndex];
    const answer = state.answers[questionIndex];
    const button = document.createElement("button");
    button.type = "button";
    button.className = `question-tile${answer ? ` ${answer.correct ? "correct" : "incorrect"}` : ""}`;
    button.disabled = Boolean(answer);
    button.style.animationDelay = `${Math.min(position * 25, 350)}ms`;
    button.innerHTML = `
      <span class="tile-status"></span>
      <span class="tile-number">${String(questionIndex + 1).padStart(2, "0")}</span>
      <strong>${question.topic}</strong>
      <span class="difficulty-badge ${question.difficulty}">${difficultyLabel(question.difficulty)} · ${question.points}</span>
      ${answer ? `<small>${escapeHtml(state.teams[answer.team].name)}</small>` : ""}
    `;
    if (!answer) button.addEventListener("click", () => openQuestion(questionIndex));
    grid.appendChild(button);
  });

  updateSummary();
  saveGame();
}

function openQuestion(index) {
  state.currentQuestion = index;
  state.pendingAdvance = false;
  const question = questions[index];

  $("#question-team-name").textContent = currentTeam().name;
  $("#question-team-name").style.color = currentTeam().color;
  $("#question-number").textContent = `Questão ${String(index + 1).padStart(2, "0")}`;
  $("#question-topic").textContent = question.topic;
  $("#question-difficulty").textContent = `${difficultyLabel(question.difficulty)} · ${question.points} pontos`;
  $("#question-title").textContent = question.text;

  const options = $("#options");
  options.innerHTML = "";
  question.options.forEach((option, optionIndex) => {
    const button = document.createElement("button");
    button.type = "button";
    button.className = "option";
    button.innerHTML = `<span>${String.fromCharCode(65 + optionIndex)}</span><strong>${option}</strong>`;
    button.addEventListener("click", () => answerQuestion(optionIndex));
    options.appendChild(button);
  });

  $("#feedback").hidden = true;
  $("#feedback").className = "feedback";
  $("#continue-button").hidden = true;
  showScreen("question");
}

function answerQuestion(selectedIndex) {
  const questionIndex = state.currentQuestion;
  if (state.answers[questionIndex]) return;

  const question = questions[questionIndex];
  const isCorrect = selectedIndex === question.correct;
  const teamIndex = state.turn;
  const team = currentTeam();

  state.answers[questionIndex] = {
    selected: selectedIndex,
    correct: isCorrect,
    team: teamIndex,
    points: isCorrect ? question.points : 0
  };

  if (isCorrect) {
    team.score += question.points;
    team.correct += 1;
  } else {
    team.wrong += 1;
  }

  [...$("#options").children].forEach((button, index) => {
    button.disabled = true;
    if (index === question.correct) button.classList.add("correct");
    if (index === selectedIndex && !isCorrect) button.classList.add("incorrect");
  });

  const feedback = $("#feedback");
  feedback.hidden = false;
  feedback.classList.add(isCorrect ? "correct" : "incorrect");
  feedback.querySelector(".feedback-score").textContent = isCorrect ? `+${question.points}` : "0";
  $("#feedback-title").textContent = isCorrect ? `${team.name} acertou!` : `${team.name} não pontuou.`;
  $("#feedback-text").textContent = question.explanation;
  $("#continue-button").hidden = false;
  state.pendingAdvance = true;
  updateSummary();
  saveGame();
}

function advanceTurn() {
  if (state.pendingAdvance) {
    state.turn = (state.turn + 1) % state.teams.length;
  }
  state.pendingAdvance = false;
  state.currentQuestion = null;

  if (answeredCount() === state.order.length) {
    showFinish();
  } else {
    renderBoard();
    showScreen("board");
  }
}

function showFinish() {
  const ranking = [...state.teams].sort((a, b) => b.score - a.score || b.correct - a.correct);
  const topScore = ranking[0].score;
  const winners = ranking.filter((team) => team.score === topScore);
  $("#finish-message").textContent = winners.length === 1
    ? `${winners[0].name} venceu com ${topScore} pontos!`
    : `Empate entre ${winners.map((team) => team.name).join(" e ")} com ${topScore} pontos.`;
  renderRanking($("#final-ranking"), true);
  updateSummary();
  saveGame();
  showScreen("finish");
}

function restartScores() {
  state.teams.forEach((team) => {
    team.score = 0;
    team.correct = 0;
    team.wrong = 0;
  });
  state.turn = 0;
  state.answers = Array(questions.length).fill(null);
  state.currentQuestion = null;
  state.pendingAdvance = false;
  renderBoard();
  showScreen("board");
}

function newGame() {
  clearGame();
  state.teams = [];
  state.turn = 0;
  state.questionsPerTeam = 1;
  state.order = questions.map((_, index) => index);
  state.answers = Array(questions.length).fill(null);
  resetSetup();
  showScreen("setup");
}

function restoreGame() {
  try {
    const saved = JSON.parse(localStorage.getItem(STORAGE_KEY));
    if (!saved?.teams?.length || !saved.questionsPerTeam || !Array.isArray(saved.order)) return false;
    Object.assign(state, saved);
    state.currentQuestion = null;
    state.pendingAdvance = false;
    if (answeredCount() === state.order.length) showFinish();
    else {
      renderBoard();
      showScreen("board");
    }
    return true;
  } catch {
    clearGame();
    return false;
  }
}

$("#add-team-button").addEventListener("click", () => addTeamInput());
$("#team-form").addEventListener("submit", startGame);
$("#questions-per-team").addEventListener("input", updateAllocationHint);
$("#continue-button").addEventListener("click", advanceTurn);
$("#restart-button").addEventListener("click", restartScores);
$("#play-again-button").addEventListener("click", restartScores);
$("#new-game-button").addEventListener("click", newGame);
$("#change-teams-button").addEventListener("click", newGame);
$("#review-button").addEventListener("click", () => {
  renderBoard();
  showScreen("board");
});

resetSetup();
if (!restoreGame()) updateSummary();

