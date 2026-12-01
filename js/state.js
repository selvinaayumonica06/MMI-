/* ==========================================================================
   MANAJEMEN STATE & LOCALSTORAGE — PETUALANGAN BELAJAR MATEMATIKA
   Menyimpan identitas siswa, progres, jawaban kuis, skor, dan refleksi.
   ========================================================================== */

(function () {
  const STORAGE_KEY = 'petualangan_belajar_matematika_v1';

  const defaultState = {
    student: {
      name: '',
      className: ''
    },
    starterAnswered: null,
    visitedTopics: [],
    completedSections: {
      intro: false,
      objectives: false,
      material: false,
      video: false,
      quiz: false,
      game: false,
      reflection: false
    },
    quiz: {
      currentIndex: 0,
      answers: {}, // { [questionId]: { selected, isCorrect } }
      submitted: false,
      score: 0,
      correctCount: 0,
      wrongCount: 0
    },
    reflection: {
      currentStep: 0,
      answers: {}, // { r1: { choice, note }, ... }
      submitted: false
    },
    audioMuted: false
  };

  function cloneDefault() {
    return JSON.parse(JSON.stringify(defaultState));
  }

  function loadState() {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (!raw) return cloneDefault();
      const parsed = JSON.parse(raw);
      return {
        ...cloneDefault(),
        ...parsed,
        student: { ...defaultState.student, ...(parsed.student || {}) },
        completedSections: { ...defaultState.completedSections, ...(parsed.completedSections || {}) },
        quiz: { ...defaultState.quiz, ...(parsed.quiz || {}) },
        reflection: { ...defaultState.reflection, ...(parsed.reflection || {}) }
      };
    } catch (e) {
      return cloneDefault();
    }
  }

  function saveState(state) {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
    } catch (e) {
      // Abaikan jika penyimpanan dibatasi
    }
  }

  const state = loadState();

  window.PBM_STATE = {
    get() {
      return state;
    },
    setStudent(name, className) {
      state.student.name = name.trim();
      state.student.className = className.trim();
      saveState(state);
    },
    markSection(key) {
      if (Object.prototype.hasOwnProperty.call(state.completedSections, key)) {
        state.completedSections[key] = true;
        saveState(state);
      }
    },
    markTopicVisited(topicId) {
      if (!state.visitedTopics.includes(topicId)) {
        state.visitedTopics.push(topicId);
      }
      if (state.visitedTopics.length >= 4) {
        state.completedSections.material = true;
      }
      saveState(state);
    },
    setStarterAnswer(val) {
      state.starterAnswered = val;
      saveState(state);
    },
    saveQuizAnswer(qId, selected, isCorrect) {
      state.quiz.answers[qId] = { selected, isCorrect };
      saveState(state);
    },
    setQuizIndex(idx) {
      state.quiz.currentIndex = idx;
      saveState(state);
    },
    finalizeQuiz(questions) {
      let correct = 0;
      let wrong = 0;
      questions.forEach((q) => {
        const rec = state.quiz.answers[q.id];
        if (rec && rec.isCorrect) correct += 1;
        else wrong += 1;
      });
      state.quiz.correctCount = correct;
      state.quiz.wrongCount = wrong;
      state.quiz.score = Math.round((correct / questions.length) * 100);
      state.quiz.submitted = true;
      state.completedSections.quiz = true;
      saveState(state);
    },
    resetQuiz() {
      state.quiz = cloneDefault().quiz;
      saveState(state);
    },
    saveReflectionStep(qId, payload) {
      state.reflection.answers[qId] = payload;
      saveState(state);
    },
    setReflectionStep(step) {
      state.reflection.currentStep = step;
      saveState(state);
    },
    submitReflection() {
      state.reflection.submitted = true;
      state.completedSections.reflection = true;
      saveState(state);
    },
    resetReflection() {
      state.reflection = cloneDefault().reflection;
      saveState(state);
    },
    toggleMute() {
      state.audioMuted = !state.audioMuted;
      saveState(state);
      return state.audioMuted;
    },
    resetAll() {
      const fresh = cloneDefault();
      Object.keys(fresh).forEach((k) => {
        state[k] = fresh[k];
      });
      saveState(state);
    }
  };
})();
