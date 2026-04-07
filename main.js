const questions = [
  {
    text: "새로운 모임에 들어갔을 때 당신은?",
    answers: [
      { label: "먼저 분위기를 띄우며 말을 건다", scores: { spark: 2, aura: 1 } },
      { label: "조용히 관찰하다 맞는 사람에게 다가간다", scores: { moon: 2, leaf: 1 } },
    ],
  },
  {
    text: "주말 계획이 비었을 때 더 끌리는 쪽은?",
    answers: [
      { label: "당일에 꽂히는 곳으로 바로 출발", scores: { spark: 2, flame: 1 } },
      { label: "집중할 취미나 휴식 루틴을 챙긴다", scores: { leaf: 2, moon: 1 } },
    ],
  },
  {
    text: "팀플에서 자연스럽게 맡게 되는 역할은?",
    answers: [
      { label: "앞에서 추진하고 결정한다", scores: { flame: 2, spark: 1 } },
      { label: "흐름을 정리하고 균형을 맞춘다", scores: { aura: 2, leaf: 1 } },
    ],
  },
  {
    text: "갈등 상황이 생기면 보통 어떻게 하나요?",
    answers: [
      { label: "빨리 털고 가자고 직접 말한다", scores: { flame: 2, spark: 1 } },
      { label: "상대 기분과 맥락을 먼저 파악한다", scores: { aura: 2, moon: 1 } },
    ],
  },
  {
    text: "가장 이상적인 하루의 템포는?",
    answers: [
      { label: "계속 자극 있고 움직임이 많은 하루", scores: { spark: 2, flame: 1 } },
      { label: "차분하고 깊이 있는 하루", scores: { moon: 2, leaf: 1 } },
    ],
  },
  {
    text: "칭찬을 들으면 더 기쁜 말은?",
    answers: [
      { label: "너랑 있으면 에너지가 올라가", scores: { spark: 2, aura: 1 } },
      { label: "너는 믿고 맡길 수 있어", scores: { leaf: 2, flame: 1 } },
    ],
  },
  {
    text: "예상 밖 문제가 생겼을 때 당신은?",
    answers: [
      { label: "일단 부딪히면서 해답을 찾는다", scores: { flame: 2, spark: 1 } },
      { label: "상황을 정리한 뒤 최적 해법을 고른다", scores: { aura: 2, leaf: 1 } },
    ],
  },
  {
    text: "친구들이 보는 당신의 핵심 매력은?",
    answers: [
      { label: "밝고 눈에 띄는 존재감", scores: { spark: 2, flame: 1 } },
      { label: "편안하고 묵직한 안정감", scores: { leaf: 2, moon: 1 } },
    ],
  },
];

const pokemonResults = {
  spark: {
    pokemon: "피카츄",
    title: "번쩍이는 분위기 메이커",
    summary: "당신은 사람 사이에서 빠르게 온도를 올리는 타입입니다. 호기심이 많고 반응이 즉각적이라 어디서든 존재감이 선명합니다.",
    traits: "즉흥성, 친화력, 밝은 에너지",
    moment: "새로운 사람을 만나거나 현장을 움직여야 할 때 가장 강합니다.",
  },
  leaf: {
    pokemon: "이브이",
    title: "유연한 밸런스 조율가",
    summary: "당신은 상황에 따라 가장 적절한 방향을 찾아내는 타입입니다. 무리하게 튀기보다 오래 가는 조합과 안정감을 잘 만듭니다.",
    traits: "적응력, 배려, 안정감",
    moment: "여러 사람의 취향을 맞추거나 꾸준함이 필요한 순간에 빛납니다.",
  },
  flame: {
    pokemon: "리자몽",
    title: "정면 돌파형 리더",
    summary: "당신은 결정을 미루지 않고 판을 앞으로 밀어붙이는 타입입니다. 추진력이 강하고 경쟁 상황에서 더 선명하게 살아납니다.",
    traits: "결단력, 추진력, 승부욕",
    moment: "목표가 분명하고 속도가 필요한 프로젝트에서 존재감이 커집니다.",
  },
  moon: {
    pokemon: "잠만보",
    title: "묵직한 힐링 탱커",
    summary: "당신은 주변을 편안하게 만들고 자기 페이스를 지키는 타입입니다. 깊이 있는 관계와 안정적인 리듬을 중요하게 생각합니다.",
    traits: "차분함, 회복력, 신뢰감",
    moment: "분위기를 안정시키거나 오래 버텨야 하는 상황에서 강합니다.",
  },
  aura: {
    pokemon: "루카리오",
    title: "직감형 전략가",
    summary: "당신은 감정과 구조를 동시에 읽는 타입입니다. 상황 파악이 빠르고, 필요할 때는 조용하게 중심을 잡습니다.",
    traits: "통찰력, 균형감, 집중력",
    moment: "복잡한 팀 상황을 정리하거나 핵심 판단이 필요한 순간에 강합니다.",
  },
};

const state = {
  currentIndex: 0,
  scores: {
    spark: 0,
    leaf: 0,
    flame: 0,
    moon: 0,
    aura: 0,
  },
};

const startButton = document.getElementById("startButton");
const retryButton = document.getElementById("retryButton");
const introCard = document.getElementById("introCard");
const quizCard = document.getElementById("quizCard");
const resultCard = document.getElementById("resultCard");
const progressText = document.getElementById("progressText");
const progressFill = document.getElementById("progressFill");
const questionTitle = document.getElementById("questionTitle");
const answers = document.getElementById("answers");
const resultBadge = document.getElementById("resultBadge");
const resultName = document.getElementById("resultName");
const resultSummary = document.getElementById("resultSummary");
const resultTraits = document.getElementById("resultTraits");
const resultMoment = document.getElementById("resultMoment");

function resetQuiz() {
  state.currentIndex = 0;
  Object.keys(state.scores).forEach((key) => {
    state.scores[key] = 0;
  });
}

function showQuiz() {
  introCard.classList.add("hidden");
  resultCard.classList.add("hidden");
  quizCard.classList.remove("hidden");
  renderQuestion();
}

function renderQuestion() {
  const currentQuestion = questions[state.currentIndex];
  const progress = ((state.currentIndex + 1) / questions.length) * 100;

  progressText.textContent = `${state.currentIndex + 1} / ${questions.length}`;
  progressFill.style.width = `${progress}%`;
  questionTitle.textContent = currentQuestion.text;
  answers.innerHTML = "";

  currentQuestion.answers.forEach((answer) => {
    const button = document.createElement("button");
    button.type = "button";
    button.className = "answer-button";
    button.textContent = answer.label;
    button.addEventListener("click", () => handleAnswer(answer.scores));
    answers.appendChild(button);
  });
}

function handleAnswer(scores) {
  Object.entries(scores).forEach(([type, value]) => {
    state.scores[type] += value;
  });

  state.currentIndex += 1;

  if (state.currentIndex < questions.length) {
    renderQuestion();
    return;
  }

  showResult();
}

function getTopResult() {
  return Object.entries(state.scores)
    .sort((a, b) => b[1] - a[1])
    .map(([type]) => type)[0];
}

function showResult() {
  const result = pokemonResults[getTopResult()];

  quizCard.classList.add("hidden");
  resultCard.classList.remove("hidden");

  resultBadge.textContent = result.pokemon;
  resultName.textContent = `${result.pokemon} 타입: ${result.title}`;
  resultSummary.textContent = result.summary;
  resultTraits.textContent = result.traits;
  resultMoment.textContent = result.moment;
}

startButton.addEventListener("click", () => {
  resetQuiz();
  showQuiz();
});

retryButton.addEventListener("click", () => {
  resetQuiz();
  showQuiz();
});
