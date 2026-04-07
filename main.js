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
    details: "피카츄 타입은 낯선 공간에서도 금방 리듬을 잡고, 주변 사람의 반응을 동력으로 삼는 편입니다. 머릿속에서 오래 계산하기보다 먼저 움직이면서 감각을 끌어올리는 쪽에 가깝고, 그 과정에서 팀 전체의 긴장을 빠르게 풀어주는 역할을 자주 맡습니다. 당신의 장점은 밝은 인상에만 있지 않습니다. 필요한 순간에 판을 가볍게 뒤집는 속도, 망설임 없이 분위기를 전환하는 센스, 처음 보는 사람과도 공기를 연결하는 유연성이 핵심입니다. 다만 너무 빨리 반응하다 보면 깊이 생각한 사람에게는 다소 급하게 보일 수 있으니, 중요한 결정에서는 한 번 정도 속도를 늦추는 습관이 완성도를 높여줍니다.",
    tips: "처음 만나는 사람이나 새 프로젝트에서 스타터 역할을 맡으면 강점이 극대화됩니다. 아이디어를 꺼내고 팀의 첫 온도를 올리는 데는 탁월하니, 이후 단계에서는 세부 정리를 잘하는 사람과 짝을 이루면 훨씬 강해집니다. 당신의 에너지는 전염성이 높기 때문에 컨디션 관리도 중요합니다. 무리하게 계속 밝게 밀기보다, 쉬는 타이밍을 스스로 설계해 두면 존재감이 더 오래 갑니다.",
    image: "https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/official-artwork/25.png",
  },
  leaf: {
    pokemon: "이브이",
    title: "유연한 밸런스 조율가",
    summary: "당신은 상황에 따라 가장 적절한 방향을 찾아내는 타입입니다. 무리하게 튀기보다 오래 가는 조합과 안정감을 잘 만듭니다.",
    traits: "적응력, 배려, 안정감",
    moment: "여러 사람의 취향을 맞추거나 꾸준함이 필요한 순간에 빛납니다.",
    details: "이브이 타입은 강한 한 방보다 폭넓은 적응력으로 승부하는 사람입니다. 분위기를 읽고, 사람의 성향을 살피고, 상황마다 무리 없는 선택을 조합해 결과를 안정적으로 끌고 갑니다. 그래서 겉으로는 조용해 보여도 실제로는 관계와 흐름을 꽤 정교하게 관리하는 편입니다. 당신은 누군가에게 부담을 주지 않으면서도 오래 신뢰받는 힘이 있고, 급격한 변화 속에서도 자신의 템포를 유지하며 가장 현실적인 답을 찾는 능력이 좋습니다. 반면 지나치게 모두에게 맞추려 들면 자신의 선호가 흐려질 수 있으니, 중요한 순간에는 내가 원하는 기준을 먼저 말하는 훈련이 필요합니다.",
    tips: "조율자 역할을 할 때 강점이 가장 크게 드러납니다. 서로 다른 의견을 연결하거나, 장기적으로 무너지지 않는 구조를 만드는 일에 잘 맞습니다. 당신은 급한 결정보다 지속 가능한 선택에서 더 좋은 성과를 내므로, 중요한 프로젝트에서는 초반 방향 설정과 운영 규칙 정리에 적극적으로 참여하는 것이 좋습니다. 배려가 큰 장점이지만, 늘 맞춰주는 쪽만 되지 않도록 자신의 조건도 명확히 제시해야 합니다.",
    image: "https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/official-artwork/133.png",
  },
  flame: {
    pokemon: "리자몽",
    title: "정면 돌파형 리더",
    summary: "당신은 결정을 미루지 않고 판을 앞으로 밀어붙이는 타입입니다. 추진력이 강하고 경쟁 상황에서 더 선명하게 살아납니다.",
    traits: "결단력, 추진력, 승부욕",
    moment: "목표가 분명하고 속도가 필요한 프로젝트에서 존재감이 커집니다.",
    details: "리자몽 타입은 멈춰 있는 상황을 가장 답답해합니다. 목표가 보이면 빠르게 방향을 정하고, 망설이는 시간보다 전진하는 시간을 늘리려는 성향이 강합니다. 그래서 팀이 주저할 때 속도를 붙이는 역할을 자주 맡고, 실제로도 압박이 큰 상황에서 집중력이 더 또렷해지는 편입니다. 당신의 강점은 단순히 리더십이라는 말로 끝나지 않습니다. 책임을 회피하지 않고, 선택의 무게를 감당하면서도 앞으로 나가려는 힘이 분명합니다. 다만 속도가 빠른 만큼 다른 사람의 준비 속도를 놓치기 쉬워, 설명과 합의 단계를 조금만 더 챙기면 훨씬 더 큰 신뢰를 얻을 수 있습니다.",
    tips: "목표가 명확한 일, 마감이 있는 일, 경쟁 구도가 있는 일에서 특히 강합니다. 초반 돌파와 의사결정은 당신이 잡고, 중후반 디테일은 꼼꼼한 사람과 분담하면 최고의 조합이 됩니다. 강한 추진력은 장점이지만 상대를 밀어붙이는 방식으로만 쓰이면 피로도가 커질 수 있으니, 중간중간 왜 이 방향으로 가는지 설명하는 습관을 붙이면 리더십의 완성도가 올라갑니다.",
    image: "https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/official-artwork/6.png",
  },
  moon: {
    pokemon: "잠만보",
    title: "묵직한 힐링 탱커",
    summary: "당신은 주변을 편안하게 만들고 자기 페이스를 지키는 타입입니다. 깊이 있는 관계와 안정적인 리듬을 중요하게 생각합니다.",
    traits: "차분함, 회복력, 신뢰감",
    moment: "분위기를 안정시키거나 오래 버텨야 하는 상황에서 강합니다.",
    details: "잠만보 타입은 조용하지만 존재감이 큽니다. 빠르게 튀는 대신 한 번 믿음을 주면 오래 가는 편이고, 주변 사람들은 당신 곁에서 이상하게 긴장이 풀리는 경험을 자주 하게 됩니다. 당신은 과한 경쟁보다 편안한 흐름과 깊이 있는 관계를 선호하고, 쉽게 흔들리지 않는 페이스로 상황을 버텨내는 힘이 좋습니다. 그래서 혼란스러운 환경에서도 중심을 잃지 않고, 감정적으로 흔들리는 사람들에게 안정감을 주는 역할을 자연스럽게 하게 됩니다. 다만 지나치게 평온함을 우선하면 기회를 놓칠 수 있으니, 필요한 순간에는 조금 더 빠르게 의사를 표현하는 연습이 도움이 됩니다.",
    tips: "긴 호흡의 작업, 꾸준함이 필요한 관계, 회복과 안정이 중요한 팀에서 강점이 큽니다. 누군가를 안심시키는 능력이 좋기 때문에 중재자나 서포터 역할에도 잘 맞습니다. 당신의 장점을 제대로 쓰려면 느리다는 평가를 두려워할 필요가 없습니다. 대신 중요한 장면에서는 준비가 끝났다는 신호를 더 명확하게 주고, 원하는 바를 짧고 분명하게 말하는 쪽이 좋습니다.",
    image: "https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/official-artwork/143.png",
  },
  aura: {
    pokemon: "루카리오",
    title: "직감형 전략가",
    summary: "당신은 감정과 구조를 동시에 읽는 타입입니다. 상황 파악이 빠르고, 필요할 때는 조용하게 중심을 잡습니다.",
    traits: "통찰력, 균형감, 집중력",
    moment: "복잡한 팀 상황을 정리하거나 핵심 판단이 필요한 순간에 강합니다.",
    details: "루카리오 타입은 겉으로 크게 드러나지 않아도 핵심을 빠르게 읽어내는 사람입니다. 사람의 표정, 관계의 미세한 온도차, 일의 구조적 문제를 동시에 감지하는 편이라 복잡한 상황에서 특히 강해집니다. 당신은 감정적 공감과 전략적 판단을 함께 가져갈 수 있어서, 누군가의 마음을 이해하면서도 일의 방향을 놓치지 않는 균형감이 좋습니다. 그래서 결정적인 순간에 조용히 판을 정리하거나, 흔들리는 팀의 축을 다시 세우는 역할을 자주 하게 됩니다. 다만 속으로 너무 많은 것을 처리하다 보면 피로가 누적되기 쉬우니, 혼자 다 파악하려 하지 말고 중간 공유를 의식적으로 늘리는 편이 좋습니다.",
    tips: "문제가 복잡할수록 당신의 가치가 높아집니다. 감정선이 얽힌 팀플, 정보가 많은 프로젝트, 판단 실수가 큰 상황에서 특히 강합니다. 당신은 혼자서도 많이 해내지만, 생각을 충분히 설명하지 않으면 주변이 당신의 판단 과정을 따라오지 못할 수 있습니다. 핵심 포인트를 짧게 구조화해서 공유하는 습관을 들이면 영향력이 훨씬 커집니다.",
    image: "https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/official-artwork/448.png",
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
const shareButton = document.getElementById("shareButton");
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
const resultDetails = document.getElementById("resultDetails");
const resultTips = document.getElementById("resultTips");
const resultImage = document.getElementById("resultImage");
const shareStatus = document.getElementById("shareStatus");

function resetQuiz() {
  state.currentIndex = 0;
  Object.keys(state.scores).forEach((key) => {
    state.scores[key] = 0;
  });
}

function updateUrlForResult(type) {
  const url = new URL(window.location.href);
  url.searchParams.set("result", type);
  window.history.replaceState({}, "", url);
}

function clearResultUrl() {
  const url = new URL(window.location.href);
  url.searchParams.delete("result");
  window.history.replaceState({}, "", url);
}

function showQuiz() {
  clearShareStatus();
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

  showResult(getTopResult());
}

function getTopResult() {
  return Object.entries(state.scores)
    .sort((a, b) => b[1] - a[1])
    .map(([type]) => type)[0];
}

function clearShareStatus() {
  shareStatus.textContent = "";
}

function getShareUrl(type) {
  const url = new URL(window.location.href);
  url.searchParams.set("result", type);
  return url.toString();
}

function getShareText(result) {
  return `내 심리테스트 결과는 ${result.pokemon} 타입, ${result.title}. 너도 테스트해봐!`;
}

function showResult(type) {
  const result = pokemonResults[type];
  if (!result) {
    return;
  }

  clearShareStatus();
  updateUrlForResult(type);
  introCard.classList.add("hidden");
  quizCard.classList.add("hidden");
  resultCard.classList.remove("hidden");

  resultBadge.textContent = result.pokemon;
  resultName.textContent = `${result.pokemon} 타입: ${result.title}`;
  resultSummary.textContent = result.summary;
  resultTraits.textContent = result.traits;
  resultMoment.textContent = result.moment;
  resultDetails.textContent = result.details;
  resultTips.textContent = result.tips;
  resultImage.src = result.image;
  resultImage.alt = `${result.pokemon} 공식 이미지`;
  shareButton.dataset.resultType = type;
}

async function shareCurrentResult() {
  const type = shareButton.dataset.resultType;
  const result = pokemonResults[type];
  if (!result) {
    shareStatus.textContent = "공유할 결과가 없습니다.";
    return;
  }

  const shareUrl = getShareUrl(type);
  const shareData = {
    title: `포켓몬 성격 실험실 - ${result.pokemon} 타입`,
    text: getShareText(result),
    url: shareUrl,
  };

  try {
    if (navigator.share) {
      await navigator.share(shareData);
      shareStatus.textContent = "공유 창을 열었습니다.";
      return;
    }

    await navigator.clipboard.writeText(shareUrl);
    shareStatus.textContent = "결과 링크를 클립보드에 복사했습니다.";
  } catch (error) {
    shareStatus.textContent = "공유에 실패했습니다. 브라우저 권한을 확인해 주세요.";
  }
}

function initFromUrl() {
  const params = new URLSearchParams(window.location.search);
  const type = params.get("result");

  if (type && pokemonResults[type]) {
    showResult(type);
  }
}

startButton.addEventListener("click", () => {
  resetQuiz();
  clearResultUrl();
  showQuiz();
});

retryButton.addEventListener("click", () => {
  resetQuiz();
  clearResultUrl();
  showQuiz();
});

shareButton.addEventListener("click", shareCurrentResult);

initFromUrl();
