"use strict";

// The IDs also identify each letter's artwork and saved progress.
const letters = {
  0: {
    title: "Моторчик в ладошках", group: "Животные", icon: "paw",
    left: "Кот", right: "ёнок", place: "Из приюта",
    recording: "letter-01.mp3?v=3", recipient: "Котёнку из приюта",
    weeklyDeed: "Узнаю, какой корм сейчас нужен котятам в приюте.",
    riddle: "Я легко помещаюсь в двух ладошках, но для клубка я грозный тигр. Почеши меня за ушком — и услышишь, как заработает мой моторчик. Кто я?",
    hint: "Мой моторчик мурлычет, а на лапках прячутся маленькие коготки.",
    deed: "Узнай в приюте, чем там кормят малышей. Собери именно такой корм и отвези его вместе со взрослым."
  },
  1: {
    title: "Первый звонок", group: "Люди", icon: "person",
    left: "Перво", right: "классник", place: "Из школы",
    recording: "letter-02.mp3?v=3", recipient: "Первокласснику",
    weeklyDeed: "Предложу первокласснику показать дорогу от раздевалки до столовой.",
    riddle: "В моём новом портфеле лежит букварь. Вчера я ещё путал классы с этажами, а сегодня впервые сел за парту и вывел в тетради палочки. Кто я?",
    hint: "Это мой самый первый учебный год.",
    deed: "Предложи новичку вместе пройти от раздевалки до класса и столовой. Спроси, что ему ещё хотелось бы найти в школе."
  },
  2: {
    title: "Тень на вырост", group: "Природа", icon: "leaf",
    left: "Саже", right: "нец", place: "Из сквера",
    recording: "letter-03.mp3?v=3", recipient: "Молодому деревцу",
    weeklyDeed: "Спрошу у садовника, когда нужно полить молодое деревце, и предложу помочь.",
    riddle: "Вчера меня привезли из питомника и посадили во дворе. Пока мой ствол тоньше черенка лопаты, но однажды в моей тени поместится целая скамейка. Кто я?",
    hint: "Так называют молодое деревце, которое выращивают для посадки.",
    deed: "Присоединись к тем, кто ухаживает за молодыми деревьями. Узнай у садовника, когда поливать деревце и сколько воды ему нужно."
  },
  3: {
    title: "Гостья в жёлтом жилете", group: "Животные", icon: "paw",
    left: "Си", right: "ница", place: "Из сада",
    recording: "letter-04.mp3?v=3", recipient: "Синице",
    weeklyDeed: "Вместе со взрослым почищу кормушку для птиц.",
    riddle: "На груди у меня жёлтый жилет, на шее — чёрный галстук. Зимой я прилетаю к кормушке и, уцепившись за край, ловко достаю семечку. Кто я?",
    hint: "Я небольшая певчая птица. Моё имя начинается со слога «си».",
    deed: "Зимой подсыпай в кормушку сырые несолёные семечки подсолнечника. Вместе со взрослым регулярно очищай кормушку от шелухи и старого корма."
  },
  6: {
    title: "Поводок на вырост", group: "Животные", icon: "paw",
    left: "Ще", right: "нок", place: "Из приюта",
    recording: "letter-07.mp3?v=3", recipient: "Щенку из приюта",
    weeklyDeed: "Узнаю в приюте, какие игрушки пригодятся щенкам.",
    riddle: "Стоит поводку звякнуть, как я начинаю вилять всем телом. Лапы у меня ещё великоваты, голос звонкий, а команду «сидеть» я только учусь выполнять. Кто я?",
    hint: "Когда вырасту, стану взрослой собакой.",
    deed: "Спроси в приюте, какие игрушки подходят маленьким собакам. Можно собрать нужные вещи вместе с друзьями и передать сотрудникам."
  },
  7: {
    title: "Начало ручья", group: "Природа", icon: "leaf",
    left: "Род", right: "ник", place: "Из леса",
    recording: "letter-08.mp3?v=3", recipient: "Роднику",
    weeklyDeed: "Узнаю, когда пройдёт уборка у родника, и приглашу взрослого поучаствовать вместе.",
    riddle: "Моя вода долго странствует под землёй. На склоне холма она выбивается наружу холодной струйкой. Отсюда начинает свой путь ручей. Что я?",
    hint: "Меня ещё называют ключом или природным источником.",
    deed: "Присоединись к уборке у источника вместе со взрослыми. Собери обёртки на берегу, оставляя камни и водные растения на своих местах."
  },
  9: {
    title: "Колючий клубок", group: "Животные", icon: "paw",
    left: "Ёж", right: "ик", place: "Из сада",
    recording: "letter-10.mp3", recipient: "Ёжику",
    weeklyDeed: "Оставлю в тихом уголке сада сухие листья для укрытия ёжика.",
    riddle: "Слышишь, кто-то сопит под листьями? Это я ищу жука. Только что у меня были видны нос и четыре лапки. Но рядом хрустнула ветка — и вот перед тобой колючий клубок. Кто я?",
    hint: "У этого зверька вытянутая мордочка, а на спине растут иголки.",
    deed: "Оставь в тихом уголке сада кучку сухих листьев. В ней ёжик сможет устроить укрытие."
  },
  10: {
    title: "Соломинка для нектара", group: "Животные", icon: "paw",
    left: "Ба", right: "бочка", place: "Из цветника",
    recording: "letter-11.mp3", recipient: "Бабочке",
    weeklyDeed: "Посажу в школьном цветнике душицу, чтобы у бабочек был нектар.",
    riddle: "Ещё недавно я была гусеницей и добиралась до обеда пешком. А теперь перелетаю с цветка на цветок! Сяду, разверну тонкий хоботок и пью нектар, как через соломинку. Кто я?",
    hint: "После превращения из куколки у меня появились четыре крыла с узорами.",
    deed: "Посади в школьном цветнике душицу. Когда она зацветёт, у бабочек появится угощение."
  },
  11: {
    title: "Куда делся мой хвост?", group: "Животные", icon: "paw",
    left: "Ля", right: "гушка", place: "От пруда",
    recording: "letter-12.mp3", recipient: "Лягушке",
    weeklyDeed: "Покажу друзьям, как наблюдать за головастиками с берега пруда.",
    riddle: "В детстве я плавала в пруду и рулила длинным хвостом. Потом у меня выросли четыре лапки, а хвост постепенно исчез. Теперь я отталкиваюсь от берега и — плюх! Кто это там сказал «ква»?",
    hint: "Пока у меня был хвост, меня называли головастиком.",
    deed: "Оставь икринки и головастиков в пруду. Покажи друзьям, как наблюдать с берега за тем, как у головастиков растут лапки."
  },
  12: {
    title: "Серёжки на ветру", group: "Природа", icon: "leaf",
    left: "Бе", right: "рёза", place: "Из рощи",
    recording: "letter-13.mp3", recipient: "Берёзе",
    weeklyDeed: "Сделаю для школьного двора табличку «Береги кору» и поставлю её рядом с деревом.",
    riddle: "Представляешь, у меня есть серёжки, а ушей нет! Весной они качаются на моих ветках. Зимой ты тоже меня узнаешь — по белому стволу с тёмными чёрточками. Что я за дерево?",
    hint: "Верхний белый слой моей коры называют берестой.",
    deed: "Сделай для школьного двора табличку «Береги кору» и поставь её рядом с деревом."
  },
  13: {
    title: "Небо у ног", group: "Природа", icon: "leaf",
    left: "Озе", right: "ро", place: "С берега",
    recording: "letter-14.mp3", recipient: "Озеру",
    weeklyDeed: "После пикника соберу с берега обёртки, пока ветер не унёс их в воду.",
    riddle: "Ночью у меня в воде дрожат звёзды. Днём по облаку скользит лодка и оставляет за собой рябь. Берега обнимают меня со всех сторон, а Байкал — мой огромный брат. Что я за водоём?",
    hint: "На карте я часто выгляжу как голубое пятно. В меня могут впадать реки.",
    deed: "После пикника собери с берега обёртки, пока ветер не унёс их в воду."
  },
  14: {
    title: "Капля с лепестками", group: "Природа", icon: "leaf",
    left: "Под", right: "снежник", place: "С опушки",
    recording: "letter-15.mp3", recipient: "Подснежнику",
    weeklyDeed: "Сфотографирую первоцветы там, где они растут, для выставки «Весна проснулась».",
    riddle: "В лесу ещё лежит снег, а я уже высунул зелёный нос. На моём тонком стебельке качается белая капелька. Наклонись поближе — видишь, у этой капельки есть лепестки! Что я за цветок?",
    hint: "В моём названии спрятался снег, из-под которого я появляюсь весной.",
    deed: "Сфотографируй первые цветы там, где они растут, и устрой в классе фотовыставку «Весна проснулась»."
  }
};

const ids = Object.keys(letters).map(Number);
const sixLetterIds = [0, 1, 2, 3, 6, 7];
const legacyIds = [0, 1, 2, 3, 4, 5, 6, 7];
const total = ids.length;
const storageKey = "pochta-dobra:letters:v3";
const byId = id => document.getElementById(id);
const fullWord = id => letters[id].left + letters[id].right;
const number = value => String(value).padStart(2, "0");

function shuffled(items) {
  const result = items.slice();
  for (let i = result.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [result[i], result[j]] = [result[j], result[i]];
  }
  return result;
}

function makeChoices(answer) {
  const distractors = shuffled(ids.filter(id => id !== answer)).slice(0, 2);
  const left = shuffled([answer, ...distractors]);
  const right = shuffled(left);
  if (left.every((id, i) => right[i] === id)) right.push(right.shift());
  return { left, right };
}

function freshGame(order = ids.slice()) {
  return { order, count: 0, stage: "puzzle", choices: makeChoices(order[0]), picks: { left: null, right: null }, hint: false, weeklyChoice: null };
}

function validList(value, size, allowed = ids) {
  return Array.isArray(value) && value.length === size && new Set(value).size === size && value.every(id => allowed.includes(id));
}

function restoreGame() {
  try {
    const saved = JSON.parse(localStorage.getItem(storageKey) ?? localStorage.getItem("pochta-dobra:letters:v2") ?? localStorage.getItem("pochta-dobra:letters:v1"));
    const originalIds = [ids, sixLetterIds, legacyIds].find(list => validList(saved?.order, list.length, list));
    if (!originalIds || !Number.isInteger(saved.count) || saved.count < 0 || saved.count > originalIds.length) return freshGame();
    const possibleStages = [];
    if (saved.count < originalIds.length) possibleStages.push("puzzle");
    if (saved.count > 0) possibleStages.push("reward");
    if (saved.count === originalIds.length) possibleStages.push("done");
    if (!possibleStages.includes(saved.stage)) return freshGame();

    // Keep previously earned stamps first. New letters follow the player's old order.
    const retained = saved.order.filter(id => ids.includes(id));
    const order = retained.concat(ids.filter(id => !retained.includes(id)));
    const count = saved.order.slice(0, saved.count).filter(id => ids.includes(id)).length;
    const oldAnswer = saved.order[saved.stage === "puzzle" ? saved.count : saved.count - 1];
    let stage = saved.stage;
    if (!ids.includes(oldAnswer) || (stage === "done" && count < total)) stage = count === total ? "done" : "puzzle";
    const answer = order[stage === "puzzle" ? count : count - 1];
    let choices = saved.choices;
    if (answer !== oldAnswer || !validList(choices?.left, 3) || !validList(choices?.right, 3) || !choices.left.includes(answer) || !choices.left.every(id => choices.right.includes(id))) choices = makeChoices(answer);
    const picks = { left: null, right: null };
    for (const side of ["left", "right"]) {
      if (answer === oldAnswer && choices[side].includes(saved.picks?.[side])) picks[side] = saved.picks[side];
    }
    const hasWeeklyChoice = ids.includes(saved.weeklyChoice) || saved.weeklyChoice === "declined";
    const weeklyChoice = hasWeeklyChoice ? saved.weeklyChoice : null;
    return { order, count, stage, choices, picks, hint: answer === oldAnswer && saved.hint === true, weeklyChoice };
  } catch {
    return freshGame();
  }
}

let state = restoreGame();
let originButton = null;
let lineFrame = 0;
const dialog = byId("dialog");
const board = byId("board");
const ink = byId("thread");
const narration = byId("letter-audio");
const weeklySelect = byId("weekly-letter");

function persist() {
  try { localStorage.setItem(storageKey, JSON.stringify(state)); } catch { /* The game also works when storage is disabled. */ }
}

function icon(name) {
  return '<svg class="icon" aria-hidden="true"><use href="#i-' + name + '"></use></svg>';
}

function stamp(artId, caption) {
  return '<span class="stamp"><span class="stamp-face"><span class="art a' + artId + '"></span><span class="stamp-caption">' + caption + '</span></span></span>';
}

function activeId() {
  return state.order[state.stage === "puzzle" ? state.count : state.count - 1];
}

function updateListenControl() {
  const playing = !narration.paused && !narration.ended;
  let label = "Послушать письмо";
  if (playing) label = "Приостановить чтение";
  else if (narration.currentTime > 0 && !narration.ended && !narration.error) label = "Продолжить чтение";
  byId("listen-label").textContent = label;
  byId("listen-icon").setAttribute("href", playing ? "#i-pause" : "#i-listen");
}

function resetNarration() {
  if (narration.hasAttribute("src")) {
    narration.pause();
    narration.removeAttribute("src");
    narration.load();
  }
  byId("listen-notice").textContent = "";
  updateListenControl();
}

function showAudioError() {
  narration.pause();
  byId("listen-notice").textContent = "Не удалось воспроизвести письмо. Нажми кнопку ещё раз.";
  updateListenControl();
}

byId("listen-button").addEventListener("click", async () => {
  if (state.stage === "done") return;
  if (!narration.paused && !narration.ended) {
    narration.pause();
    return;
  }
  const source = letters[activeId()].recording;
  byId("listen-notice").textContent = "";
  if (narration.getAttribute("src") !== source || narration.error) narration.src = source;
  if (narration.ended) narration.currentTime = 0;
  try {
    await narration.play();
  } catch (error) {
    if (error.name !== "AbortError" && narration.getAttribute("src") === source) showAudioError();
  }
});
for (const event of ["play", "pause", "ended"]) narration.addEventListener(event, updateListenControl);
narration.addEventListener("error", () => {
  if (narration.hasAttribute("src")) showAudioError();
});
window.addEventListener("pagehide", () => narration.pause());

for (const id of ids) weeklySelect.add(new Option(letters[id].recipient, String(id)));

function updateWeeklyPreview() {
  const selected = weeklySelect.value;
  byId("weekly-preview").textContent = selected ? letters[Number(selected)].weeklyDeed : "";
  byId("weekly-save").disabled = selected === "";
}

function renderWeekly(editing = false) {
  const choice = state.weeklyChoice;
  const showForm = editing || choice === null;
  const declined = choice === "declined";
  byId("weekly-form").hidden = !showForm;
  byId("weekly-reply").hidden = showForm;
  byId("weekly-save").hidden = !showForm;
  byId("weekly-edit").hidden = showForm;
  byId("weekly-edit").textContent = declined ? "Выбрать дело" : "Изменить выбор";
  byId("weekly-decline").hidden = !showForm && declined;
  weeklySelect.value = ids.includes(choice) ? String(choice) : "";
  updateWeeklyPreview();
  if (!showForm) {
    byId("weekly-stamp").hidden = declined;
    if (!declined) byId("weekly-stamp").innerHTML = stamp(choice, letters[choice].place);
    byId("weekly-result").textContent = declined ? "Выбор пропущен. Все марки в твоём альбоме." : letters[choice].weeklyDeed;
  }
}

function saveWeeklyChoice(choice) {
  if (state.stage !== "done") return;
  state.weeklyChoice = choice;
  persist();
  renderWeekly();
  focusReading("weekly-result");
}

weeklySelect.addEventListener("change", updateWeeklyPreview);
byId("weekly-save").addEventListener("click", () => {
  if (weeklySelect.value !== "") saveWeeklyChoice(Number(weeklySelect.value));
});
byId("weekly-decline").addEventListener("click", () => saveWeeklyChoice("declined"));
byId("weekly-edit").addEventListener("click", () => {
  renderWeekly(true);
  weeklySelect.focus();
});

function renderAlbum() {
  byId("score").textContent = state.count + " из " + total;
  byId("progress").setAttribute("aria-valuenow", state.count);
  byId("progress").setAttribute("aria-valuetext", state.count + " из " + total);
  byId("progress-ink").style.width = (state.count / total * 100) + "%";
  const grid = byId("stamp-grid");
  grid.replaceChildren();
  state.order.forEach((id, index) => {
    const earned = index < state.count;
    const current = index === state.count && state.stage === "puzzle";
    const button = document.createElement("button");
    button.type = "button";
    button.className = "album-stamp" + (earned ? " earned" : current ? " current" : "");
    button.disabled = !earned;
    button.dataset.id = id;
    const label = "Марка " + (index + 1) + ". " + (earned ? fullWord(id) + ". Открыть идею помощи" : current ? "Текущее письмо" : "Пока не открыта");
    button.setAttribute("aria-label", label);
    button.title = label;
    button.innerHTML = stamp(id, number(index + 1));
    grid.append(button);
  });
  byId("album-note").textContent = state.count === 0 ? "За каждую отгадку в альбоме появится цветная марка." : "Нажми на собранную марку, чтобы снова открыть идею помощи.";
}

function renderPieces(side) {
  const group = byId(side === "left" ? "starts" : "ends");
  group.replaceChildren();
  for (const id of state.choices[side]) {
    const button = document.createElement("button");
    button.type = "button";
    button.className = "piece";
    button.dataset.side = side;
    button.dataset.id = id;
    button.textContent = letters[id][side];
    const pin = document.createElement("span");
    pin.className = "pin";
    pin.setAttribute("aria-hidden", "true");
    button.append(pin);
    group.append(button);
  }
}

function updateLine() {
  if (state.stage !== "puzzle") { ink.removeAttribute("d"); return; }
  const left = byId("starts").querySelector('[aria-pressed="true"] .pin');
  const right = byId("ends").querySelector('[aria-pressed="true"] .pin');
  if (!left || !right) { ink.removeAttribute("d"); return; }
  const target = board.getBoundingClientRect();
  const center = el => {
    const rect = el.getBoundingClientRect();
    return { x: rect.left + rect.width / 2 - target.left, y: rect.top + rect.height / 2 - target.top };
  };
  const a = center(left);
  const b = center(right);
  const bend = (b.x - a.x) * .49;
  ink.setAttribute("d", ["M", a.x, a.y, "C", a.x + bend, a.y, b.x - bend, b.y, b.x, b.y].join(" "));
}

function scheduleLine() {
  cancelAnimationFrame(lineFrame);
  lineFrame = requestAnimationFrame(updateLine);
}

function updatePicks() {
  for (const button of board.querySelectorAll(".piece")) {
    button.setAttribute("aria-pressed", String(state.picks[button.dataset.side] === Number(button.dataset.id)));
  }
  const { left, right } = state.picks;
  const preview = byId("pair-preview");
  preview.replaceChildren();
  if (left === null && right === null) {
    preview.append("Твоё слово ");
    const blank = document.createElement("span");
    blank.className = "empty-slot";
    blank.textContent = "···";
    blank.setAttribute("aria-label", "пока не собрано");
    preview.append(blank);
  } else {
    preview.append("Твоё слово ");
    const word = document.createElement("strong");
    word.textContent = (left === null ? "…" : letters[left].left) + (right === null ? "…" : letters[right].right);
    preview.append(word);
  }
  scheduleLine();
}

function updateHint() {
  byId("hint-note").hidden = !state.hint;
  byId("hint-note").textContent = state.hint ? letters[activeId()].hint : "";
  byId("hint-button").setAttribute("aria-expanded", String(state.hint));
}

function resetFeedback() {
  byId("feedback").textContent = "";
  board.classList.remove("wrong");
}

function focusReading(id) {
  const el = byId(id);
  el.focus({ preventScroll: true });
  const box = el.getBoundingClientRect();
  if (box.top < 0 || box.bottom > window.innerHeight) el.scrollIntoView({ block: "center" });
}

function render() {
  const solving = state.stage === "puzzle";
  const finished = state.stage === "done";
  byId("letter").hidden = finished;
  byId("puzzle").hidden = !solving;
  byId("reward").hidden = state.stage !== "reward";
  byId("finish").hidden = !finished;
  const skip = document.querySelector(".skip");
  skip.href = finished ? "#finish-title" : "#letter-title";
  skip.textContent = finished ? "К итогам" : "К загадке";
  renderAlbum();
  resetFeedback();
  resetNarration();
  if (finished) {
    renderWeekly();
    return;
  }
  const id = activeId();
  const letter = letters[id];
  const index = solving ? state.count + 1 : state.count;
  byId("letter-number").textContent = "Письмо " + number(index) + " / " + number(total);
  byId("category").innerHTML = icon(letter.icon) + letter.group;
  byId("letter-title").textContent = letter.title;
  byId("riddle").textContent = letter.riddle;
  byId("letter-stamp").innerHTML = stamp(id, letter.place);
  if (solving) {
    renderPieces("left");
    renderPieces("right");
    updatePicks();
    updateHint();
  } else {
    byId("reward-title").textContent = "Верно! Это " + fullWord(id).toLocaleLowerCase("ru") + ".";
    byId("deed").textContent = letter.deed;
    byId("next-button").innerHTML = icon(state.count === total ? "album" : "mail") + (state.count === total ? "Открыть весь альбом" : "Следующее письмо");
  }
}

board.addEventListener("click", event => {
  const button = event.target.closest("button.piece");
  if (!button || state.stage !== "puzzle") return;
  const side = button.dataset.side;
  const id = Number(button.dataset.id);
  state.picks[side] = state.picks[side] === id ? null : id;
  resetFeedback();
  updatePicks();
  persist();
});

byId("hint-button").addEventListener("click", () => {
  state.hint = !state.hint;
  updateHint();
  persist();
});

byId("check-button").addEventListener("click", () => {
  if (state.stage !== "puzzle") return;
  const { left, right } = state.picks;
  const feedback = byId("feedback");
  if (left === null || right === null) {
    feedback.textContent = left === null && right === null ? "Выбери начало и конец слова, затем нажми «Проверить»." : left === null ? "Осталось выбрать начало слова слева." : "Осталось выбрать конец слова справа.";
    byId(left === null ? "starts" : "ends").querySelector("button").focus({ preventScroll: true });
    return;
  }
  if (left !== activeId() || right !== activeId()) {
    board.classList.add("wrong");
    feedback.textContent = left === right ? "Получилось слово «" + fullWord(left).toLocaleLowerCase("ru") + "». Это другое письмо. Попробуй ещё раз!" : "Эта пара не подходит к загадке. Попробуй заменить одну из половинок.";
    return;
  }
  state.count += 1;
  state.stage = "reward";
  persist();
  render();
  focusReading("reward-title");
});

byId("next-button").addEventListener("click", () => {
  if (state.stage !== "reward") return;
  if (state.count === total) {
    state.stage = "done";
  } else {
    state.stage = "puzzle";
    state.choices = makeChoices(state.order[state.count]);
    state.picks = { left: null, right: null };
    state.hint = false;
  }
  persist();
  render();
  focusReading(state.stage === "done" ? "finish-title" : "letter-title");
});

function openDialog(html, source) {
  narration.pause();
  originButton = source;
  byId("dialog-content").innerHTML = html;
  dialog.showModal();
}

byId("dialog-close").addEventListener("click", () => dialog.close());
dialog.addEventListener("click", event => {
  if (event.target === dialog) {
    const box = dialog.getBoundingClientRect();
    if (event.clientX < box.left || event.clientX > box.right || event.clientY < box.top || event.clientY > box.bottom) dialog.close();
  }
  if (event.target.closest("[data-dismiss]")) dialog.close();
  if (event.target.closest("[data-restart]")) {
    originButton = null;
    dialog.close();
    restartGame();
  }
});
dialog.addEventListener("close", () => {
  if (originButton?.isConnected) originButton.focus({ preventScroll: true });
  originButton = null;
});

byId("how-button").addEventListener("click", event => {
  openDialog('<h2 id="dialog-title">Как играть</h2><ol class="how-list"><li>Прочитай письмо или нажми «Послушать письмо» и догадайся, кто его написал.</li><li>Нажми на начало и конец отгадки. Между половинками появится линия. Чтобы изменить пару, выбери другую половинку.</li><li>Нажми «Проверить». Верная отгадка принесёт марку и откроет идею помощи.</li></ol><p>Если трудно, открой подсказку. Можно пробовать сколько угодно раз.</p><div class="dialog-actions"><button type="button" class="primary-button" data-dismiss>К игре</button></div>', event.currentTarget);
});

byId("stamp-grid").addEventListener("click", event => {
  const button = event.target.closest("button.earned");
  if (!button) return;
  const id = Number(button.dataset.id);
  const letter = letters[id];
  openDialog('<div class="dialog-stamp" aria-hidden="true">' + stamp(id, letter.place) + '</div><h2 id="dialog-title">' + fullWord(id) + '</h2><div class="dialog-deed"><h3>Как помочь</h3><p>' + letter.deed + '</p></div><div class="dialog-actions"><button type="button" class="primary-button" data-dismiss>К игре</button></div>', button);
});

function restartGame() {
  const order = shuffled(ids);
  if (order[0] === state.order[0]) [order[0], order[1]] = [order[1], order[0]];
  state = freshGame(order);
  persist();
  render();
  focusReading("letter-title");
}

byId("restart-button").addEventListener("click", event => {
  openDialog('<h2 id="dialog-title">Начать заново?</h2><p>Альбом снова станет пустым, а письма и половинки слов перемешаются.</p><div class="dialog-actions"><button type="button" class="secondary-button" data-dismiss>Оставить как есть</button><button type="button" class="primary-button" data-restart>Начать заново</button></div>', event.currentTarget);
});
byId("again-button").addEventListener("click", restartGame);
window.addEventListener("resize", scheduleLine);
if ("ResizeObserver" in window) new ResizeObserver(scheduleLine).observe(board);
if (document.fonts) document.fonts.ready.then(scheduleLine);
byId("game-layout").hidden = false;
persist();
render();
