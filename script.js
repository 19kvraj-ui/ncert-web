/* =====================================================
   NCERT CLASS 10 – FULL COMMON SCRIPT.JS
   Home + Subjects + Timer + Quiz + Progress + Personalization
===================================================== */

/* ---------- CONTINUE WHERE LEFT OFF ---------- */
function continueStudy() {
let last = localStorage.getItem("lastPage");
if (last) window.location.href = last;
else alert("No saved chapter yet");
}

function saveChapter(page) {
localStorage.setItem("lastPage", page);
alert("Progress saved ✅");
}

/* ---------- DARK MODE ---------- */
function toggleDark() {
document.body.classList.toggle("dark");
localStorage.setItem("dark", document.body.classList.contains("dark"));
}
if (localStorage.getItem("dark") === "true") {
document.body.classList.add("dark");
}

/* ================= STUDY TIMER (POMODORO) ================= */

let studyTime = 25 * 60;   // 25 minutes
let breakTime = 5 * 60;    // 5 minutes
let currentTime = studyTime;
let timerInterval = null;
let isStudy = true;

function startTimer() {
  if (timerInterval) return; // prevent multiple intervals

  timerInterval = setInterval(() => {
    currentTime--;
    updateTimerDisplay();

    if (currentTime <= 0) {
      clearInterval(timerInterval);
      timerInterval = null;

      if (isStudy) {
        alert("Study session complete! 💪 Time for a 5 min break.");
        currentTime = breakTime;
        isStudy = false;
        document.getElementById("motivation").innerText =
          "Break time ☕ Relax for 5 minutes";
      } else {
        alert("Break over! 🔥 Back to study.");
        currentTime = studyTime;
        isStudy = true;
        document.getElementById("motivation").innerText =
          "Focus time! Let’s study 💪";
      }

      updateTimerDisplay();
    }
  }, 1000);
}

function resetTimer() {
  clearInterval(timerInterval);
  timerInterval = null;
  isStudy = true;
  currentTime = studyTime;
  updateTimerDisplay();
  let m = document.getElementById("motivation");
  if (m) m.innerText = "";
}

function updateTimerDisplay() {
  let min = Math.floor(currentTime / 60);
  let sec = currentTime % 60;
  let t = document.getElementById("timer");
  if (t) {
    t.innerText = `${min}:${sec < 10 ? "0" : ""}${sec}`;
  }
}


/* ---------- DAILY STUDY CHECKLIST ---------- */
function addTask() {
let input = document.getElementById("taskInput");
if (!input || input.value.trim() === "") return;

let li = document.createElement("li");
li.innerHTML = `<input type="checkbox"> ${input.value}`;
li.querySelector("input").onchange = saveTasks;
document.getElementById("taskList").appendChild(li);
input.value = "";
saveTasks();
}

function saveTasks() {
let tasks = [];
document.querySelectorAll("#taskList li").forEach(li => {
tasks.push({
text: li.innerText,
done: li.querySelector("input").checked
});
});
localStorage.setItem("tasks", JSON.stringify(tasks));
updateProgressFromTasks();
}

function loadTasks() {
let tasks = JSON.parse(localStorage.getItem("tasks")) || [];
let list = document.getElementById("taskList");
if (!list) return;

list.innerHTML = "";
tasks.forEach(t => {
let li = document.createElement("li");
li.innerHTML = `<input type="checkbox"> ${t.text}`;
li.querySelector("input").checked = t.done;
li.querySelector("input").onchange = saveTasks;
list.appendChild(li);
});
updateProgressFromTasks();
}

/* ---------- PROGRESS TRACKER ---------- */
function updateProgressFromTasks() {
let list = document.getElementById("taskList");
if (!list) return;

let total = list.children.length;
let done = document.querySelectorAll("#taskList input:checked").length;
let percent = total === 0 ? 0 : Math.round((done / total) * 100);

updateProgress(percent);
}

function updateProgress(value) {
let fill = document.getElementById("progressFill");
let text = document.getElementById("progressText");
if (!fill || !text) return;

fill.style.width = value + "%";
text.innerText = value + "% completed";
localStorage.setItem("progress", value);
}

document.addEventListener("DOMContentLoaded", () => {
let p = localStorage.getItem("progress");
if (p) updateProgress(p);
loadTasks();
});

/* ---------- QUICK MCQ QUIZ ---------- */
let mcq = {
question: "What is the degree of a quadratic equation?",
options: ["1", "2", "3", "4"],
answer: 1,
reason: "Highest power of variable is 2"
};

document.addEventListener("DOMContentLoaded", () => {
let q = document.getElementById("q");
if (q) q.innerText = mcq.question;
});

function checkMCQ(i) {
let res = document.getElementById("res");
if (!res) return;

if (i === mcq.answer) {
res.innerText = "Correct 💪 You’re improving";
increaseProgress(5);
} else {
res.innerText = "Wrong ❌ " + mcq.reason;

// Save mistake
let mistakes = JSON.parse(localStorage.getItem("mistakes")) || [];
mistakes.push({
question: mcq.question,
your: mcq.options[i],
correct: mcq.options[mcq.answer],
why: mcq.reason
});
localStorage.setItem("mistakes", JSON.stringify(mistakes));
}
}

/* ---------- CONFIDENCE PROGRESS ---------- */
function increaseProgress(add) {
let current = Number(localStorage.getItem("progress")) || 0;
let updated = Math.min(100, current + add);
updateProgress(updated);
}

/* ---------- SELF TEST ---------- */
function showAnswer() {
let ans = document.getElementById("ans");
if (ans) ans.style.display = "block";
}

/* ---------- SEARCH (CHAPTER / SUBJECT) ---------- */
function filterChapters() {
let input = document.getElementById("search");
let list = document.getElementById("chapterList");
if (!input || !list) return;

let value = input.value.toLowerCase();
list.querySelectorAll("li").forEach(li => {
li.style.display =
li.innerText.toLowerCase().includes(value) ? "" : "none";
});
}

/* ---------- ACCESSIBILITY: TEXT TO SPEECH ---------- */
function speakText(text) {
if (!window.speechSynthesis) return;
let msg = new SpeechSynthesisUtterance(text);
speechSynthesis.speak(msg);
}
/* ---------- TRANSLATE LANGUAGE SWITCH ---------- */
function changeLanguage(lang) {
if (!lang) return;

let iframe = document.querySelector("iframe.goog-te-menu-frame");
if (!iframe) {
alert("Please wait... try again");
return;
}

let innerDoc = iframe.contentDocument || iframe.contentWindow.document;
let items = innerDoc.querySelectorAll(".goog-te-menu2-item span.text");

items.forEach(el => {
if (el.innerText.toLowerCase().includes(lang)) {
el.click();
}
});
}
/* ========== QUIZ SYSTEM ========== */

let quizzes = {
  maths: {
    question: "Degree of quadratic equation?",
    options: ["1","2","3","4"],
    answer: "2"
  },
  science: {
    question: "Unit of electric current?",
    options: ["Volt","Ampere","Ohm","Watt"],
    answer: "Ampere"
  },
  social: {
    question: "Father of Indian Constitution?",
    options: ["Gandhi","Nehru","Ambedkar","Patel"],
    answer: "Ambedkar"
  },
  english: {
    question: "Author of 'A Letter to God'?",
    options: ["Tagore","G.L. Fuentes","Shakespeare","Wordsworth"],
    answer: "G.L. Fuentes"
  }
};

function startQuiz(subject) {
  localStorage.setItem("quizSubject", subject);
  location.href = "quiz.html";
}

document.addEventListener("DOMContentLoaded", () => {
  let subject = localStorage.getItem("quizSubject");
  if (!subject || !document.getElementById("question")) return;

  let q = quizzes[subject];

  document.getElementById("subjectTitle").innerText =
    subject.toUpperCase() + " QUIZ";

  document.getElementById("question").innerText = q.question;
  document.getElementById("o0").innerText = q.options[0];
  document.getElementById("o1").innerText = q.options[1];
  document.getElementById("o2").innerText = q.options[2];
  document.getElementById("o3").innerText = q.options[3];

  document.getElementById("answer").innerText =
    "Answer: " + q.answer;
});

function showAnswer() {
  document.getElementById("answer").style.display = "block";
}

function finishQuiz() {
  let done = Number(localStorage.getItem("quizDone")) || 0;
  done += 25; // 4 subjects = 100%
  localStorage.setItem("quizDone", done);
  alert("Quiz completed!");
  location.href = "index.html";
}

/* ---------- QUIZ PROGRESS HOME ---------- */
document.addEventListener("DOMContentLoaded", () => {
  let p = document.getElementById("quizProgress");
  if (!p) return;
  let done = localStorage.getItem("quizDone") || 0;
  p.innerText = done + "% completed";
});
function startQuiz(subject) {
  alert(subject + " quiz selected");
}
function showAnswer() {
  document.getElementById("ans").style.display = "block";
}

function finishQuiz() {
  let done = Number(localStorage.getItem("quizDone")) || 0;
  done += 25; // per subject
  if (done > 100) done = 100;
  localStorage.setItem("quizDone", done);
  alert("Quiz saved!");
  location.href = "index.html";
}

// Home page progress
document.addEventListener("DOMContentLoaded", () => {
  let p = document.getElementById("quizProgress");
  if (p) {
    p.innerText = (localStorage.getItem("quizDone") || 0) + "% completed";
  }
});
/* ========== QUIZ TIMER ========== */

let quizSeconds = 60; // 1 minute
let quizInterval = null;

document.addEventListener("DOMContentLoaded", () => {
  let qt = document.getElementById("quizTimer");
  if (!qt) return; // quiz page illa na stop

  quizInterval = setInterval(() => {
    quizSeconds--;

    let min = Math.floor(quizSeconds / 60);
    let sec = quizSeconds % 60;

    qt.innerText =
      (min < 10 ? "0" : "") + min + ":" +
      (sec < 10 ? "0" : "") + sec;

    if (quizSeconds <= 0) {
      clearInterval(quizInterval);
      alert("⏰ Time up! Quiz finished.");
      finishQuiz(); // auto save + go home
    }
  }, 1000);
});
document.addEventListener("DOMContentLoaded", () => {
  let done = localStorage.getItem("quizDone") || 0;

  let text = document.getElementById("quizProgress");
  let fill = document.getElementById("quizFill");

  if (text) text.innerText = done + "% completed";
  if (fill) fill.style.width = done + "%";
});
