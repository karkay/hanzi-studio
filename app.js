/* ==========================================================================
   Hanzi Studio · Interactive Logic, Live TTS & Progress Persistence
   ========================================================================== */

(function () {
  "use strict";

  const STORAGE_KEY = "hanzi_studio_progress_v1";
  const PREFS_KEY = "hanzi_studio_prefs_v1";

  // -------------------- State --------------------
  const state = {
    activeTab: "practice",
    mode: "reading", // "reading" | "listening"
    levelFilter: "all",
    topicFilter: "all",
    filteredSentences: [...SENTENCES],
    currentIndex: 0,
    showPinyin: true,
    showGloss: true,
    showTones: true,
    showTranslation: true,
    // Listening reveal states for current sentence
    revealChars: true,
    revealPinyin: true,
    revealGloss: true,
    // Selected character for quickbar (only shown when user clicks a character)
    selectedChar: null,
    selectedContext: "",
    // Saved characters map: { [char]: { char, pinyin, tone, meaning, mastered, learnedAt, reviews, custom } }
    savedChars: {},
    // TTS state
    voices: [],
    selectedVoiceURI: "",
    audioEngine: "auto", // "auto" | "cloud" | "browser"
    rate: 0.75,
    isSequencePlaying: false,
    sequenceCancelToken: 0,
    speechFailedOnce: false,
    // Flashcards state
    fcActive: false,
    fcList: [],
    fcIndex: 0,
    fcRevealed: false,
    fcAudioFirst: false
  };

  // Unique characters in curriculum
  const CURRICULUM_CHARS = new Set();
  SENTENCES.forEach((s) =>
    s.words.forEach((w) => {
      if (w.chars) w.chars.forEach((ch) => CURRICULUM_CHARS.add(ch.c));
    })
  );

  // -------------------- DOM Elements --------------------
  const $ = (id) => document.getElementById(id);

  const els = {
    navTabs: document.querySelectorAll(".nav-tab"),
    tabPanels: document.querySelectorAll(".tab-panel"),
    navLearnedCount: $("navLearnedCount"),
    ttsWarning: $("ttsWarning"),

    // Home / Practice card controls
    hskPills: document.querySelectorAll(".hsk-pill"),
    sentenceLevel: $("sentenceLevel"),
    sentenceCounter: $("sentenceCounter"),
    modeReadingBtn: $("modeReadingBtn"),
    modeListeningBtn: $("modeListeningBtn"),
    toggleOptionsBtn: $("toggleOptionsBtn"),
    optionsDrawer: $("optionsDrawer"),
    levelFilter: $("levelFilter"),
    topicFilter: $("topicFilter"),
    globalSpeed: $("globalSpeed"),
    audioEngineSelect: $("audioEngineSelect"),
    voiceSelect: $("voiceSelect"),
    ttsAudio: $("ttsAudio"),
    togglePinyin: $("togglePinyin"),
    toggleGloss: $("toggleGloss"),
    toggleTones: $("toggleTones"),
    playWordByWordBtn: $("playWordByWordBtn"),

    // Listening mode reveal strip
    listeningBanner: $("listeningBanner"),
    revealCharsBtn: $("revealCharsBtn"),
    revealPinyinBtn: $("revealPinyinBtn"),
    revealAllBtn: $("revealAllBtn"),

    // Sentence stage & primary buttons
    sentenceStage: $("sentenceStage"),
    naturalTranslation: $("naturalTranslation"),
    playSentenceBtn: $("playSentenceBtn"),
    stopSpeechBtn: $("stopSpeechBtn"),
    prevSentenceBtn: $("prevSentenceBtn"),
    nextSentenceBtn: $("nextSentenceBtn"),
    markAllLearnedBtn: $("markAllLearnedBtn"),

    // Character quickbar (shown on character click)
    charQuickbar: $("charQuickbar"),
    inspChar: $("inspChar"),
    inspPinyin: $("inspPinyin"),
    inspMeaning: $("inspMeaning"),
    inspContext: $("inspContext"),
    inspSpeakBtn: $("inspSpeakBtn"),
    inspToggleLearnedBtn: $("inspToggleLearnedBtn"),
    closeQuickbarBtn: $("closeQuickbarBtn"),

    // Saved progress tab
    statLearned: $("statLearned"),
    statLearnedOf: $("statLearnedOf"),
    statMastered: $("statMastered"),
    statSentences: $("statSentences"),
    startFlashcardsBtn: $("startFlashcardsBtn"),
    playAllSavedBtn: $("playAllSavedBtn"),
    openAddCharModalBtn: $("openAddCharModalBtn"),
    exportProgressBtn: $("exportProgressBtn"),
    importProgressInput: $("importProgressInput"),
    savedSearchInput: $("savedSearchInput"),
    savedFilterStatus: $("savedFilterStatus"),
    savedSortBy: $("savedSortBy"),
    savedEmptyState: $("savedEmptyState"),
    savedCharactersGrid: $("savedCharactersGrid"),
    goToPracticeBtn: $("goToPracticeBtn"),

    // Flashcards
    flashcardPanel: $("flashcardPanel"),
    flashcardCounter: $("flashcardCounter"),
    flashcardAudioFirst: $("flashcardAudioFirst"),
    closeFlashcardsBtn: $("closeFlashcardsBtn"),
    fcChar: $("fcChar"),
    fcPinyin: $("fcPinyin"),
    fcMeaning: $("fcMeaning"),
    fcExamples: $("fcExamples"),
    fcSpeakBtn: $("fcSpeakBtn"),
    fcFlipBtn: $("fcFlipBtn"),
    fcNeedsReviewBtn: $("fcNeedsReviewBtn"),
    fcMasteredBtn: $("fcMasteredBtn"),
    fcNextBtn: $("fcNextBtn"),

    // Live TTS Studio
    customTtsInput: $("customTtsInput"),
    customSpeakBtn: $("customSpeakBtn"),
    customSpeakSlowBtn: $("customSpeakSlowBtn"),
    customStopBtn: $("customStopBtn"),
    customBreakdownStage: $("customBreakdownStage"),

    // Modal & Toast
    addCharModal: $("addCharModal"),
    closeAddCharModal: $("closeAddCharModal"),
    cancelAddCharBtn: $("cancelAddCharBtn"),
    addCharForm: $("addCharForm"),
    newCharInput: $("newCharInput"),
    newPinyinInput: $("newPinyinInput"),
    newToneInput: $("newToneInput"),
    newMeaningInput: $("newMeaningInput"),
    toast: $("toast")
  };

  // -------------------- Persistence --------------------
  function loadStorage() {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (raw) {
        const parsed = JSON.parse(raw);
        if (parsed && typeof parsed === "object") {
          state.savedChars = parsed;
        }
      }
      const rawPrefs = localStorage.getItem(PREFS_KEY);
      if (rawPrefs) {
        const prefs = JSON.parse(rawPrefs);
        if (typeof prefs.rate === "number") state.rate = prefs.rate;
        if (typeof prefs.showTones === "boolean") state.showTones = prefs.showTones;
        if (typeof prefs.selectedVoiceURI === "string") state.selectedVoiceURI = prefs.selectedVoiceURI;
        if (typeof prefs.audioEngine === "string") state.audioEngine = prefs.audioEngine;
      }
    } catch (e) {
      console.warn("Could not read localStorage:", e);
    }
  }

  function saveProgress() {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(state.savedChars));
    } catch (e) {
      console.warn("Could not write progress:", e);
    }
    updateProgressMetrics();
  }

  function savePrefs() {
    try {
      localStorage.setItem(
        PREFS_KEY,
        JSON.stringify({
          rate: state.rate,
          showTones: state.showTones,
          selectedVoiceURI: state.selectedVoiceURI,
          audioEngine: state.audioEngine
        })
      );
    } catch (e) {
      // ignore
    }
  }

  // -------------------- Toast --------------------
  let toastTimer = null;
  function showToast(msg) {
    els.toast.textContent = msg;
    els.toast.classList.remove("hidden");
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => {
      els.toast.classList.add("hidden");
    }, 2400);
  }

  // -------------------- Live Text-to-Speech Engine (Mobile + Desktop) --------------------
  const speechSupported =
    typeof window !== "undefined" &&
    "speechSynthesis" in window &&
    typeof window.SpeechSynthesisUtterance === "function";

  const isMobileDevice =
    /iPhone|iPad|iPod|Android|Mobile|Silk/i.test(navigator.userAgent || "") ||
    (navigator.platform === "MacIntel" && navigator.maxTouchPoints > 1);

  let sharedAudioCtx = null;
  let activePlayToken = 0;

  function unlockAudioContext() {
    try {
      const AudioCtx = window.AudioContext || window.webkitAudioContext;
      if (AudioCtx) {
        if (!sharedAudioCtx) sharedAudioCtx = new AudioCtx();
        if (sharedAudioCtx.state === "suspended") sharedAudioCtx.resume();
      }
    } catch (e) {
      // ignore unlock errors
    }
  }

  function setListenButtonPlaying(playing) {
    if (!els.playSentenceBtn) return;
    els.playSentenceBtn.classList.toggle("is-playing", playing);
    els.playSentenceBtn.innerHTML = playing
      ? '<span aria-hidden="true">🔊</span><span>Playing...</span>'
      : '<span aria-hidden="true">🔊</span><span>Listen</span>';
  }

  function buildCloudTtsUrls(text) {
    const clean = text.trim();
    const encoded = encodeURIComponent(clean);
    return [
      `https://dict.youdao.com/dictvoice?le=zh&audio=${encoded}`,
      `https://translate.google.com/translate_tts?ie=UTF-8&client=tw-ob&tl=zh-CN&q=${encoded}`
    ];
  }

  function loadVoices() {
    if (!speechSupported) return;

    const allVoices = window.speechSynthesis.getVoices() || [];
    const zhVoices = allVoices.filter((v) => /^zh([-_]|$)/i.test(v.lang));
    zhVoices.sort((a, b) => {
      const score = (v) => {
        let s = 0;
        const lang = (v.lang || "").toLowerCase();
        const name = (v.name || "").toLowerCase();
        if (lang.includes("cn") || lang.includes("hans")) s += 20;
        if (name.includes("tingting") || name.includes("xiaoxiao") || name.includes("google") || name.includes("mandarin")) s += 10;
        if (lang.includes("hk") || lang.includes("yue")) s -= 15;
        return s;
      };
      return score(b) - score(a);
    });

    state.voices = zhVoices;
    els.voiceSelect.innerHTML = "";

    if (zhVoices.length === 0) {
      const opt = document.createElement("option");
      opt.value = "";
      opt.textContent = "Auto Mandarin (zh-CN)";
      els.voiceSelect.appendChild(opt);
    } else {
      els.ttsWarning.classList.add("hidden");
      zhVoices.forEach((v) => {
        const opt = document.createElement("option");
        opt.value = v.voiceURI;
        opt.textContent = `${v.name} (${v.lang})`;
        els.voiceSelect.appendChild(opt);
      });
      if (state.selectedVoiceURI && zhVoices.some((v) => v.voiceURI === state.selectedVoiceURI)) {
        els.voiceSelect.value = state.selectedVoiceURI;
      } else {
        state.selectedVoiceURI = zhVoices[0].voiceURI;
        els.voiceSelect.value = state.selectedVoiceURI;
      }
    }
  }

  function stopAudioElement() {
    if (!els.ttsAudio) return;
    try {
      els.ttsAudio.onended = null;
      els.ttsAudio.onerror = null;
      els.ttsAudio.onplaying = null;
      els.ttsAudio.pause();
      els.ttsAudio.currentTime = 0;
    } catch (e) {
      // ignore
    }
  }

  function stopSpeech(opts = {}) {
    activePlayToken++;
    if (!opts.keepSequence) {
      state.sequenceCancelToken++;
      state.isSequencePlaying = false;
    }
    stopAudioElement();
    if (speechSupported && (window.speechSynthesis.speaking || window.speechSynthesis.pending)) {
      try {
        window.speechSynthesis.cancel();
      } catch (e) {
        // ignore
      }
    }
    window.__hanziActiveUtterance = null;
    if (!opts.keepUi) {
      els.stopSpeechBtn.classList.add("hidden");
      setListenButtonPlaying(false);
      clearSpeakingHighlights();
    }
  }

  function clearSpeakingHighlights() {
    document.querySelectorAll(".word-group.speaking").forEach((el) => el.classList.remove("speaking"));
    document.querySelectorAll(".saved-char-card.speaking-card").forEach((el) => el.classList.remove("speaking-card"));
  }

  function shouldUseCloudAudio() {
    if (state.audioEngine === "cloud") return true;
    if (state.audioEngine === "browser") return false;
    // Auto mode: prefer HTML5 MP3 audio on mobile devices (works on iOS Safari, Chrome iOS,
    // in-app browsers, and bypasses iPhone mute switch & missing local Chinese TTS voices),
    // or whenever Web Speech is unavailable / has no Mandarin voice / previously failed.
    if (isMobileDevice || !speechSupported || state.speechFailedOnce) return true;
    if (state.voices.length === 0) return true;
    return false;
  }

  function speakViaCloudAudio(text, options, token, fallbackToBrowser) {
    const audio = els.ttsAudio;
    if (!audio) {
      if (fallbackToBrowser) {
        speakViaBrowserSpeech(text, options, token, false);
      } else if (options.onEnd) {
        options.onEnd();
      }
      return;
    }

    const urls = buildCloudTtsUrls(text);
    const rate = Math.min(2.0, Math.max(0.5, options.rate || state.rate));
    let urlIdx = 0;

    function finish() {
      if (token !== activePlayToken) return;
      if (options.onEnd) options.onEnd();
    }

    function tryNextUrl() {
      if (token !== activePlayToken) return;
      if (urlIdx >= urls.length) {
        if (fallbackToBrowser && speechSupported) {
          speakViaBrowserSpeech(text, options, token, false);
        } else {
          showToast("Audio unavailable — check connection or switch Audio Engine in Options");
          finish();
        }
        return;
      }

      const url = urls[urlIdx++];
      audio.onended = finish;
      audio.onerror = () => {
        if (token !== activePlayToken) return;
        tryNextUrl();
      };
      audio.onplaying = () => {
        if (token !== activePlayToken) return;
        try {
          audio.playbackRate = rate;
        } catch (e) {
          // ignore
        }
        if (options.onStart) options.onStart();
      };

      audio.src = url;
      // Set playbackRate after setting src (iOS resets playbackRate on src change)
      audio.defaultPlaybackRate = rate;
      audio.playbackRate = rate;

      const playPromise = audio.play();
      if (playPromise && typeof playPromise.then === "function") {
        playPromise
          .then(() => {
            if (token === activePlayToken) {
              audio.playbackRate = rate;
            }
          })
          .catch(() => {
            if (token !== activePlayToken) return;
            tryNextUrl();
          });
      }
    }

    tryNextUrl();
  }

  function speakViaBrowserSpeech(text, options, token, fallbackToCloud) {
    if (!speechSupported) {
      if (fallbackToCloud) {
        speakViaCloudAudio(text, options, token, false);
      } else if (options.onEnd) {
        options.onEnd();
      }
      return;
    }

    unlockAudioContext();
    if (state.voices.length === 0) {
      loadVoices();
    }

    const synth = window.speechSynthesis;
    const hadActiveSpeech = synth.speaking || synth.pending;

    if (synth.paused) {
      try {
        synth.resume();
      } catch (e) {
        // ignore
      }
    }

    if (hadActiveSpeech) {
      try {
        synth.cancel();
      } catch (e) {
        // ignore
      }
    }

    const utter = new SpeechSynthesisUtterance(text);
    utter.lang = "zh-CN";
    utter.rate = Math.min(2.0, Math.max(0.5, options.rate || state.rate));
    utter.pitch = 1.0;

    if (state.voices.length > 0) {
      const chosen =
        state.voices.find((v) => v.voiceURI === state.selectedVoiceURI) || state.voices[0];
      if (chosen) {
        utter.voice = chosen;
        utter.lang = (chosen.lang || "zh-CN").replace("_", "-");
      }
    }

    // Keep global reference to avoid mobile WebKit/Chrome GC mid-speech
    window.__hanziActiveUtterance = utter;

    let started = false;
    let settled = false;
    let watchdog = null;

    function done() {
      if (settled) return;
      settled = true;
      clearTimeout(watchdog);
      if (window.__hanziActiveUtterance === utter) {
        window.__hanziActiveUtterance = null;
      }
      if (token === activePlayToken && options.onEnd) {
        options.onEnd();
      }
    }

    function triggerFallback() {
      if (settled || token !== activePlayToken) return;
      settled = true;
      clearTimeout(watchdog);
      state.speechFailedOnce = true;
      try {
        synth.cancel();
      } catch (e) {
        // ignore
      }
      if (fallbackToCloud) {
        speakViaCloudAudio(text, options, token, false);
      } else {
        done();
      }
    }

    utter.onstart = () => {
      started = true;
      clearTimeout(watchdog);
      if (token === activePlayToken && options.onStart) options.onStart();
    };
    if (options.onBoundary) utter.onboundary = options.onBoundary;
    utter.onend = done;
    utter.onerror = (evt) => {
      const errType = evt && evt.error;
      if (errType === "canceled" || errType === "interrupted") {
        done();
        return;
      }
      if (!started && fallbackToCloud) {
        triggerFallback();
      } else {
        done();
      }
    };

    const doSpeak = () => {
      if (token !== activePlayToken || settled) return;
      try {
        if (synth.paused) synth.resume();
        synth.speak(utter);
        // If browser speech silently stalls on mobile without starting, fall back to cloud audio
        if (fallbackToCloud) {
          watchdog = setTimeout(() => {
            if (!started && !settled && token === activePlayToken) {
              triggerFallback();
            }
          }, 900);
        }
      } catch (e) {
        triggerFallback();
      }
    };

    // Only delay slightly if we had to cancel an in-flight utterance (prevents iOS race)
    if (hadActiveSpeech) {
      setTimeout(doSpeak, 60);
    } else {
      doSpeak();
    }
  }

  function speakText(text, options = {}) {
    if (!text) return;
    stopSpeech({ keepSequence: Boolean(options.keepSequence), keepUi: Boolean(options.keepUi) });
    const token = activePlayToken;

    const useCloud = shouldUseCloudAudio();
    if (useCloud) {
      speakViaCloudAudio(text, options, token, state.audioEngine !== "cloud");
    } else {
      speakViaBrowserSpeech(text, options, token, state.audioEngine !== "browser");
    }
  }

  function getSentenceText(sentence) {
    return sentence.words
      .map((w) => (w.punct ? w.punct : w.chars.map((ch) => ch.c).join("")))
      .join("");
  }

  function playCurrentSentence() {
    const sentence = getCurrentSentence();
    if (!sentence) return;

    const fullText = getSentenceText(sentence);
    const wordOffsets = [];
    let cursor = 0;
    sentence.words.forEach((w, idx) => {
      const txt = w.punct ? w.punct : w.chars.map((ch) => ch.c).join("");
      wordOffsets.push({ idx, start: cursor, end: cursor + txt.length, isPunct: !!w.punct });
      cursor += txt.length;
    });

    els.stopSpeechBtn.classList.remove("hidden");
    setListenButtonPlaying(true);

    speakText(fullText, {
      rate: state.rate,
      keepUi: true,
      onBoundary: (evt) => {
        if (typeof evt.charIndex !== "number") return;
        const match = wordOffsets.find(
          (w) => !w.isPunct && evt.charIndex >= w.start && evt.charIndex < w.end
        );
        if (match) {
          clearSpeakingHighlights();
          const groupEl = els.sentenceStage.querySelector(`[data-word-index="${match.idx}"]`);
          if (groupEl) groupEl.classList.add("speaking");
        }
      },
      onEnd: () => {
        clearSpeakingHighlights();
        setListenButtonPlaying(false);
        els.stopSpeechBtn.classList.add("hidden");
      }
    });
  }

  function playWordByWord() {
    const sentence = getCurrentSentence();
    if (!sentence) return;
    stopSpeech();

    const token = ++state.sequenceCancelToken;
    state.isSequencePlaying = true;
    els.stopSpeechBtn.classList.remove("hidden");

    const speakableWords = sentence.words
      .map((w, idx) => ({ w, idx }))
      .filter((item) => !item.w.punct && item.w.chars && item.w.chars.length > 0);

    let step = 0;
    const slowerRate = Math.max(0.5, state.rate - 0.12);

    function speakNext() {
      if (token !== state.sequenceCancelToken || step >= speakableWords.length) {
        clearSpeakingHighlights();
        state.isSequencePlaying = false;
        els.stopSpeechBtn.classList.add("hidden");
        return;
      }

      const { w, idx } = speakableWords[step];
      const text = w.chars.map((ch) => ch.c).join("");
      clearSpeakingHighlights();
      const groupEl = els.sentenceStage.querySelector(`[data-word-index="${idx}"]`);
      if (groupEl) groupEl.classList.add("speaking");

      step++;
      speakText(text, {
        rate: slowerRate,
        keepSequence: true,
        keepUi: true,
        onEnd: () => {
          if (token !== state.sequenceCancelToken) return;
          setTimeout(speakNext, 260);
        }
      });
    }

    speakNext();
  }

  // -------------------- Character Saving Helpers --------------------
  function getCharInfo(char, fallback = {}) {
    if (state.savedChars[char]) {
      return state.savedChars[char];
    }
    const dict = CHAR_DICT[char];
    return {
      char,
      pinyin: fallback.p || fallback.pinyin || (dict ? dict.p : ""),
      tone: fallback.t || fallback.tone || (dict ? dict.t : 5),
      meaning: fallback.m || fallback.meaning || (dict ? dict.m : "—")
    };
  }

  function isCharLearned(char) {
    return Boolean(state.savedChars[char]);
  }

  function saveCharToLearned(charObj, silent = false) {
    const ch = charObj.char || charObj.c;
    if (!ch) return;
    const existing = state.savedChars[ch];
    const dict = CHAR_DICT[ch];
    state.savedChars[ch] = {
      char: ch,
      pinyin: charObj.pinyin || charObj.p || (existing && existing.pinyin) || (dict ? dict.p : ""),
      tone: Number(charObj.tone || charObj.t || (existing && existing.tone) || (dict ? dict.t : 5)),
      meaning: charObj.meaning || charObj.m || (existing && existing.meaning) || (dict ? dict.m : ""),
      mastered: existing ? existing.mastered : false,
      learnedAt: existing ? existing.learnedAt : Date.now(),
      reviews: existing ? existing.reviews : 0,
      custom: Boolean(charObj.custom || (existing && existing.custom))
    };
    saveProgress();
    if (!silent) showToast(`Saved "${ch}" (${state.savedChars[ch].pinyin}) to My Characters`);
  }

  function removeCharFromLearned(ch, silent = false) {
    if (state.savedChars[ch]) {
      delete state.savedChars[ch];
      saveProgress();
      if (!silent) showToast(`Removed "${ch}" from saved characters`);
    }
  }

  function toggleCharLearned(charObj) {
    const ch = charObj.char || charObj.c;
    if (isCharLearned(ch)) {
      removeCharFromLearned(ch);
    } else {
      saveCharToLearned(charObj);
    }
    refreshAfterProgressChange();
  }

  function refreshAfterProgressChange() {
    renderSentenceStage();
    renderQuickbar();
    renderSavedCharacters();
    renderCustomBreakdown();
  }

  // -------------------- Practice View Rendering --------------------
  function getCurrentSentence() {
    if (state.filteredSentences.length === 0) return null;
    if (state.currentIndex >= state.filteredSentences.length) state.currentIndex = 0;
    return state.filteredSentences[state.currentIndex];
  }

  function populateTopics() {
    const pool =
      state.levelFilter === "all"
        ? SENTENCES
        : SENTENCES.filter((s) => s.level === state.levelFilter);
    const topics = [...new Set(pool.map((s) => s.topic))];
    const prev = state.topicFilter;
    els.topicFilter.innerHTML = '<option value="all">All Topics</option>';
    topics.forEach((t) => {
      const opt = document.createElement("option");
      opt.value = t;
      opt.textContent = t;
      els.topicFilter.appendChild(opt);
    });
    if (prev !== "all" && topics.includes(prev)) {
      els.topicFilter.value = prev;
    } else {
      state.topicFilter = "all";
      els.topicFilter.value = "all";
    }
  }

  function setLevelFilter(level) {
    state.levelFilter = level;
    if (els.levelFilter) els.levelFilter.value = level;
    if (els.hskPills) {
      els.hskPills.forEach((pill) => {
        pill.classList.toggle("active", pill.dataset.level === level);
      });
    }
    populateTopics();
    applyFilters();
  }

  function applyFilters() {
    state.filteredSentences = SENTENCES.filter((s) => {
      const levelOk = state.levelFilter === "all" || s.level === state.levelFilter;
      const topicOk = state.topicFilter === "all" || s.topic === state.topicFilter;
      return levelOk && topicOk;
    });
    state.currentIndex = 0;
    loadSentence(0);
  }

  function setMode(mode) {
    state.mode = mode;
    els.modeReadingBtn.classList.toggle("active", mode === "reading");
    els.modeListeningBtn.classList.toggle("active", mode === "listening");

    if (mode === "listening") {
      els.listeningBanner.classList.remove("hidden");
      resetListeningMasks();
      renderSentenceStage();
      renderTranslationBox();
      // Play synchronously inside user tap so mobile Safari/Chrome permits audio
      playCurrentSentence();
      return;
    } else {
      els.listeningBanner.classList.add("hidden");
      state.revealChars = true;
      state.revealPinyin = true;
      state.revealGloss = true;
      state.showTranslation = true;
    }
    renderSentenceStage();
    renderTranslationBox();
  }

  function resetListeningMasks() {
    state.revealChars = false;
    state.revealPinyin = false;
    state.revealGloss = false;
    state.showTranslation = false;
  }

  function loadSentence(index) {
    stopSpeech();
    if (state.filteredSentences.length === 0) return;
    state.currentIndex = (index + state.filteredSentences.length) % state.filteredSentences.length;
    state.selectedChar = null;
    els.charQuickbar.classList.add("hidden");

    if (state.mode === "listening") {
      resetListeningMasks();
    } else {
      state.revealChars = true;
      state.revealPinyin = true;
      state.revealGloss = true;
      state.showTranslation = true;
    }

    const current = getCurrentSentence();
    if (els.sentenceLevel && current) els.sentenceLevel.textContent = current.level;
    els.sentenceCounter.textContent = `${state.currentIndex + 1} / ${state.filteredSentences.length}`;

    renderSentenceStage();
    renderTranslationBox();
  }

  function renderSentenceStage() {
    const sentence = getCurrentSentence();
    if (!sentence) {
      els.sentenceStage.innerHTML = "<p>No sentences match the current filter.</p>";
      return;
    }

    els.sentenceStage.innerHTML = "";
    els.sentenceStage.classList.toggle("hide-pinyin", !state.showPinyin);
    els.sentenceStage.classList.toggle("hide-gloss", !state.showGloss);

    sentence.words.forEach((word, wIdx) => {
      const group = document.createElement("div");
      group.className = "word-group";
      group.dataset.wordIndex = String(wIdx);

      if (word.punct) {
        group.classList.add("punct-group");
        const pSpan = document.createElement("span");
        pSpan.className = "punct-hanzi";
        pSpan.textContent = word.punct;
        group.appendChild(pSpan);
        els.sentenceStage.appendChild(group);
        return;
      }

      if (state.mode === "listening") {
        if (!state.revealChars) group.classList.add("masked-char");
        if (!state.revealPinyin) group.classList.add("masked-pinyin");
        if (!state.revealGloss) group.classList.add("masked-gloss");
      }

      const charsRow = document.createElement("div");
      charsRow.className = "word-chars-row";
      const wordText = word.chars.map((x) => x.c).join("");

      word.chars.forEach((item) => {
        const tile = document.createElement("button");
        tile.type = "button";
        tile.className = "char-tile";
        if (isCharLearned(item.c)) tile.classList.add("learned");
        if (state.selectedChar && state.selectedChar.c === item.c) {
          tile.classList.add("selected");
        }
        tile.setAttribute("aria-label", `${item.c}, ${item.p}, ${item.m}`);

        const hanziEl = document.createElement("span");
        hanziEl.className = `char-hanzi tone-${item.t}`;
        hanziEl.textContent = item.c;

        const pinyinEl = document.createElement("span");
        pinyinEl.className = `char-pinyin tone-${item.t}`;
        pinyinEl.textContent = item.p;

        // Character on top, Pinyin directly underneath
        tile.appendChild(hanziEl);
        tile.appendChild(pinyinEl);

        tile.addEventListener("click", () => {
          state.selectedChar = { c: item.c, p: item.p, t: item.t, m: item.m };
          state.selectedContext = `${wordText} · ${word.gloss || item.m}`;
          renderQuickbar();
          els.sentenceStage.querySelectorAll(".char-tile.selected").forEach((el) => el.classList.remove("selected"));
          tile.classList.add("selected");
          speakText(item.c);
        });

        charsRow.appendChild(tile);
      });

      group.appendChild(charsRow);

      // Word-for-word gloss directly below the word's characters & pinyin
      const glossEl = document.createElement("div");
      glossEl.className = "word-gloss";
      glossEl.textContent = word.gloss || "·";
      glossEl.title = `Click to hear: ${wordText}`;
      glossEl.style.cursor = "pointer";
      glossEl.addEventListener("click", () => speakText(wordText));
      group.appendChild(glossEl);

      els.sentenceStage.appendChild(group);
    });

    const sentenceChars = [];
    sentence.words.forEach((w) => {
      if (w.chars) w.chars.forEach((ch) => sentenceChars.push(ch.c));
    });
    const uniqueSentenceChars = [...new Set(sentenceChars)];
    const allLearned = uniqueSentenceChars.every((c) => isCharLearned(c));
    els.markAllLearnedBtn.textContent = allLearned
      ? "✓ All characters saved"
      : "+ Save all characters in sentence";
  }

  function renderTranslationBox() {
    const sentence = getCurrentSentence();
    if (!sentence) return;

    els.naturalTranslation.textContent = sentence.english;
    els.naturalTranslation.classList.toggle("blurred", !state.showTranslation);
  }

  function renderQuickbar() {
    if (!state.selectedChar) {
      els.charQuickbar.classList.add("hidden");
      return;
    }
    const ch = state.selectedChar.c;
    const canonical = CHAR_DICT[ch];
    const saved = state.savedChars[ch];

    const pinyin = (saved && saved.pinyin) || state.selectedChar.p || (canonical ? canonical.p : "");
    const tone = (saved && saved.tone) || state.selectedChar.t || (canonical ? canonical.t : 5);
    const meaning = (saved && saved.meaning) || state.selectedChar.m || (canonical ? canonical.m : "");

    els.inspChar.textContent = ch;
    els.inspChar.className = `quickbar-hanzi tone-${tone}`;
    els.inspPinyin.textContent = pinyin;
    els.inspPinyin.className = `quickbar-pinyin tone-${tone}`;
    els.inspMeaning.textContent = meaning;
    els.inspContext.textContent = state.selectedContext || "";

    const learned = isCharLearned(ch);
    els.inspToggleLearnedBtn.textContent = learned ? "✓ Saved" : "+ Save";
    els.inspToggleLearnedBtn.className = learned ? "btn btn-jade btn-sm" : "btn btn-primary btn-sm";
    els.charQuickbar.classList.remove("hidden");
  }

  // -------------------- Saved Progress Tab --------------------
  function updateProgressMetrics() {
    const savedList = Object.values(state.savedChars);
    const totalSaved = savedList.length;
    const totalCurriculum = CURRICULUM_CHARS.size;
    const curriculumLearned = [...CURRICULUM_CHARS].filter((c) => isCharLearned(c)).length;
    const masteredCount = savedList.filter((item) => item.mastered).length;

    let sentencesCovered = 0;
    SENTENCES.forEach((s) => {
      const chars = [];
      s.words.forEach((w) => {
        if (w.chars) w.chars.forEach((c) => chars.push(c.c));
      });
      if (chars.length > 0 && chars.every((c) => isCharLearned(c))) {
        sentencesCovered++;
      }
    });

    els.navLearnedCount.textContent = String(totalSaved);
    els.statLearned.textContent = String(totalSaved);
    els.statLearnedOf.textContent = `${curriculumLearned} of ${totalCurriculum} curriculum chars`;
    els.statMastered.textContent = String(masteredCount);
    els.statSentences.textContent = `${sentencesCovered} / ${SENTENCES.length}`;
  }

  function getFilteredSavedList() {
    const q = (els.savedSearchInput.value || "").trim().toLowerCase();
    const status = els.savedFilterStatus.value;
    const sortBy = els.savedSortBy.value;

    let list = Object.values(state.savedChars);

    if (status === "learning") list = list.filter((x) => !x.mastered);
    if (status === "mastered") list = list.filter((x) => x.mastered);

    if (q) {
      list = list.filter(
        (x) =>
          x.char.includes(q) ||
          (x.pinyin || "").toLowerCase().includes(q) ||
          (x.meaning || "").toLowerCase().includes(q)
      );
    }

    if (sortBy === "recent") {
      list.sort((a, b) => (b.learnedAt || 0) - (a.learnedAt || 0));
    } else if (sortBy === "pinyin") {
      list.sort((a, b) => (a.pinyin || "").localeCompare(b.pinyin || ""));
    } else if (sortBy === "tone") {
      list.sort((a, b) => (a.tone || 5) - (b.tone || 5) || (a.pinyin || "").localeCompare(b.pinyin || ""));
    }

    return list;
  }

  function renderSavedCharacters() {
    const allCount = Object.keys(state.savedChars).length;
    const list = getFilteredSavedList();

    els.savedEmptyState.classList.toggle("hidden", allCount > 0);
    els.savedCharactersGrid.innerHTML = "";

    if (allCount > 0 && list.length === 0) {
      els.savedCharactersGrid.innerHTML =
        '<p style="color: var(--ink-muted); grid-column: 1 / -1;">No saved characters match your search or filter.</p>';
      return;
    }

    list.forEach((item) => {
      const card = document.createElement("article");
      card.className = "saved-char-card";
      card.dataset.savedChar = item.char;

      const examples = CHAR_EXAMPLES[item.char] || [];
      const exHtml =
        examples.length > 0
          ? `<div class="saved-example" title="Click to hear example sentence">
               <span class="saved-example-zh">${examples[0].zh}</span>
               <span>${examples[0].english}</span>
             </div>`
          : "";

      const dateStr = item.learnedAt
        ? new Date(item.learnedAt).toLocaleDateString(undefined, { month: "short", day: "numeric" })
        : "";

      card.innerHTML = `
        <div class="saved-card-top">
          <div class="saved-hanzi-block">
            <span class="saved-hanzi tone-${item.tone || 5}">${item.char}</span>
            <span class="saved-pinyin tone-${item.tone || 5}">${item.pinyin || ""}</span>
          </div>
          <div class="saved-card-controls">
            <button type="button" class="tts-round-btn" title="Listen to pronunciation" aria-label="Pronounce ${item.char}">🔊</button>
            <button type="button" class="mastery-badge ${item.mastered ? "mastered" : "learning"}" title="Toggle mastery status">
              ${item.mastered ? "★ Mastered" : "Learning"}
            </button>
          </div>
        </div>
        <div class="saved-meaning">${escapeHtml(item.meaning || "—")}</div>
        ${exHtml}
        <div class="saved-card-footer">
          <span>Saved ${dateStr}</span>
          <button type="button" class="remove-char-btn">Remove</button>
        </div>
      `;

      card.querySelector(".tts-round-btn").addEventListener("click", () => {
        speakText(item.char);
      });

      const exEl = card.querySelector(".saved-example");
      if (exEl && examples[0]) {
        exEl.style.cursor = "pointer";
        exEl.addEventListener("click", () => speakText(examples[0].zh));
      }

      card.querySelector(".mastery-badge").addEventListener("click", () => {
        state.savedChars[item.char].mastered = !state.savedChars[item.char].mastered;
        state.savedChars[item.char].reviews = (state.savedChars[item.char].reviews || 0) + 1;
        saveProgress();
        renderSavedCharacters();
        renderQuickbar();
      });

      card.querySelector(".remove-char-btn").addEventListener("click", () => {
        removeCharFromLearned(item.char);
        refreshAfterProgressChange();
      });

      els.savedCharactersGrid.appendChild(card);
    });
  }

  function playAllSavedLoop() {
    const list = getFilteredSavedList();
    if (list.length === 0) {
      showToast("Save some characters first to start an audio review loop.");
      return;
    }

    if (state.isSequencePlaying) {
      stopSpeech();
      els.playAllSavedBtn.textContent = "🔊 Audio Loop";
      return;
    }

    stopSpeech();
    const token = ++state.sequenceCancelToken;
    state.isSequencePlaying = true;
    els.playAllSavedBtn.textContent = "⏹ Stop Loop";

    let idx = 0;
    function nextCard() {
      if (token !== state.sequenceCancelToken || idx >= list.length) {
        clearSpeakingHighlights();
        state.isSequencePlaying = false;
        els.playAllSavedBtn.textContent = "🔊 Audio Loop";
        return;
      }

      const item = list[idx];
      clearSpeakingHighlights();
      const cardEl = els.savedCharactersGrid.querySelector(`[data-saved-char="${CSS.escape(item.char)}"]`);
      if (cardEl) {
        cardEl.classList.add("speaking-card");
        cardEl.scrollIntoView({ behavior: "smooth", block: "nearest" });
      }

      idx++;
      speakText(item.char, {
        rate: Math.max(0.55, state.rate - 0.1),
        keepSequence: true,
        onEnd: () => {
          if (token !== state.sequenceCancelToken) return;
          setTimeout(nextCard, 650);
        }
      });
    }

    nextCard();
  }

  // -------------------- Flashcard Revisit Mode --------------------
  function startFlashcards() {
    const list = getFilteredSavedList();
    if (list.length === 0) {
      showToast("Save at least one character to start flashcard review.");
      return;
    }
    state.fcList = [...list].sort(() => Math.random() - 0.5);
    state.fcIndex = 0;
    state.fcActive = true;
    els.flashcardPanel.classList.remove("hidden");
    renderFlashcard();
  }

  function renderFlashcard() {
    if (!state.fcActive || state.fcList.length === 0) return;
    const item = state.fcList[state.fcIndex];
    state.fcRevealed = false;

    els.flashcardCounter.textContent = `${state.fcIndex + 1} / ${state.fcList.length}`;
    els.fcChar.textContent = state.fcAudioFirst ? "?" : item.char;
    els.fcChar.className = `fc-char tone-${item.tone || 5}`;
    els.fcPinyin.textContent = item.pinyin || "";
    els.fcPinyin.className = `fc-pinyin tone-${item.tone || 5}`;
    els.fcPinyin.classList.add("hidden");
    els.fcMeaning.textContent = item.meaning || "";
    els.fcMeaning.classList.add("hidden");

    const examples = CHAR_EXAMPLES[item.char] || [];
    els.fcExamples.innerHTML =
      examples.length > 0 ? `${examples[0].zh} — ${examples[0].english}` : "";
    els.fcExamples.classList.add("hidden");

    els.fcFlipBtn.classList.remove("hidden");
    els.fcNeedsReviewBtn.classList.add("hidden");
    els.fcMasteredBtn.classList.add("hidden");

    speakText(item.char);
  }

  function revealFlashcard() {
    const item = state.fcList[state.fcIndex];
    if (!item) return;
    state.fcRevealed = true;
    els.fcChar.textContent = item.char;
    els.fcPinyin.classList.remove("hidden");
    els.fcMeaning.classList.remove("hidden");
    els.fcExamples.classList.remove("hidden");
    els.fcFlipBtn.classList.add("hidden");
    els.fcNeedsReviewBtn.classList.remove("hidden");
    els.fcMasteredBtn.classList.remove("hidden");
  }

  function nextFlashcard() {
    if (state.fcList.length === 0) return;
    state.fcIndex = (state.fcIndex + 1) % state.fcList.length;
    renderFlashcard();
  }

  // -------------------- Tab 3: Custom Live TTS Studio --------------------
  function renderCustomBreakdown() {
    const text = (els.customTtsInput.value || "").trim();
    els.customBreakdownStage.innerHTML = "";
    if (!text) return;

    const chars = Array.from(text);
    chars.forEach((ch) => {
      const isCjk = /[\u4e00-\u9fff]/.test(ch);
      const group = document.createElement("div");
      group.className = isCjk ? "word-group" : "word-group punct-group";

      if (!isCjk) {
        const span = document.createElement("span");
        span.className = "punct-hanzi";
        span.textContent = ch;
        group.appendChild(span);
        els.customBreakdownStage.appendChild(group);
        return;
      }

      const info = getCharInfo(ch);
      const tile = document.createElement("button");
      tile.type = "button";
      tile.className = "char-tile";
      if (isCharLearned(ch)) tile.classList.add("learned");

      tile.innerHTML = `
        <span class="char-hanzi tone-${info.tone}">${ch}</span>
        <span class="char-pinyin tone-${info.tone}">${info.pinyin || "·"}</span>
      `;

      tile.addEventListener("click", () => {
        speakText(ch);
        if (info.pinyin) {
          toggleCharLearned(info);
        } else {
          openAddCharModal(ch);
        }
      });

      const gloss = document.createElement("div");
      gloss.className = "word-gloss";
      gloss.textContent = info.meaning !== "—" ? info.meaning : "click to add";

      group.appendChild(tile);
      group.appendChild(gloss);
      els.customBreakdownStage.appendChild(group);
    });
  }

  // -------------------- Modal & Export/Import --------------------
  function openAddCharModal(prefillChar = "") {
    els.newCharInput.value = prefillChar;
    const dict = CHAR_DICT[prefillChar];
    els.newPinyinInput.value = dict ? dict.p : "";
    els.newToneInput.value = dict ? String(dict.t) : "1";
    els.newMeaningInput.value = dict ? dict.m : "";
    els.addCharModal.classList.remove("hidden");
    (prefillChar ? els.newPinyinInput : els.newCharInput).focus();
  }

  function closeAddCharModal() {
    els.addCharModal.classList.add("hidden");
  }

  function exportProgress() {
    const payload = {
      app: "Hanzi Studio",
      exportedAt: new Date().toISOString(),
      savedChars: state.savedChars
    };
    const blob = new Blob([JSON.stringify(payload, null, 2)], { type: "application/json" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = `hanzi-studio-progress-${new Date().toISOString().slice(0, 10)}.json`;
    a.click();
    URL.revokeObjectURL(url);
    showToast("Exported your learned characters backup!");
  }

  function importProgress(file) {
    if (!file) return;
    const reader = new FileReader();
    reader.onload = () => {
      try {
        const parsed = JSON.parse(String(reader.result));
        const incoming = parsed.savedChars || parsed;
        if (incoming && typeof incoming === "object") {
          let count = 0;
          Object.keys(incoming).forEach((ch) => {
            const entry = incoming[ch];
            if (entry && entry.char) {
              state.savedChars[ch] = entry;
              count++;
            }
          });
          saveProgress();
          refreshAfterProgressChange();
          showToast(`Imported ${count} saved characters!`);
        }
      } catch (e) {
        showToast("Could not read that JSON backup file.");
      }
    };
    reader.readAsText(file);
  }

  function escapeHtml(str) {
    return String(str)
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;");
  }

  // -------------------- Event Wiring --------------------
  function bindEvents() {
    // Tabs
    els.navTabs.forEach((btn) => {
      btn.addEventListener("click", () => {
        stopSpeech();
        const tab = btn.dataset.tab;
        state.activeTab = tab;
        els.navTabs.forEach((t) => {
          const active = t.dataset.tab === tab;
          t.classList.toggle("active", active);
          t.setAttribute("aria-selected", String(active));
        });
        els.tabPanels.forEach((p) => {
          p.classList.toggle("active", p.id === `tab-${tab}`);
        });
        if (tab === "progress") renderSavedCharacters();
        if (tab === "tts") renderCustomBreakdown();
      });
    });

    // Options Drawer Toggle
    els.toggleOptionsBtn.addEventListener("click", () => {
      const isOpen = !els.optionsDrawer.classList.contains("hidden");
      els.optionsDrawer.classList.toggle("hidden", isOpen);
      els.toggleOptionsBtn.setAttribute("aria-expanded", String(!isOpen));
    });

    // Mode switch
    els.modeReadingBtn.addEventListener("click", () => setMode("reading"));
    els.modeListeningBtn.addEventListener("click", () => setMode("listening"));

    // HSK Level Bar pills
    if (els.hskPills) {
      els.hskPills.forEach((pill) => {
        pill.addEventListener("click", () => {
          setLevelFilter(pill.dataset.level || "all");
        });
      });
    }

    // Options Controls
    els.levelFilter.addEventListener("change", () => {
      setLevelFilter(els.levelFilter.value);
    });
    els.topicFilter.addEventListener("change", () => {
      state.topicFilter = els.topicFilter.value;
      applyFilters();
    });
    els.globalSpeed.addEventListener("change", () => {
      state.rate = parseFloat(els.globalSpeed.value) || 0.75;
      savePrefs();
    });
    if (els.audioEngineSelect) {
      els.audioEngineSelect.addEventListener("change", () => {
        state.audioEngine = els.audioEngineSelect.value;
        state.speechFailedOnce = false;
        savePrefs();
      });
    }
    els.voiceSelect.addEventListener("change", () => {
      state.selectedVoiceURI = els.voiceSelect.value;
      savePrefs();
    });
    els.togglePinyin.addEventListener("change", () => {
      state.showPinyin = els.togglePinyin.checked;
      renderSentenceStage();
    });
    els.toggleGloss.addEventListener("change", () => {
      state.showGloss = els.toggleGloss.checked;
      renderSentenceStage();
    });
    els.toggleTones.addEventListener("change", () => {
      state.showTones = els.toggleTones.checked;
      document.body.classList.toggle("tone-colors-on", state.showTones);
      savePrefs();
    });

    // Listening reveal buttons
    els.revealCharsBtn.addEventListener("click", () => {
      state.revealChars = true;
      renderSentenceStage();
    });
    els.revealPinyinBtn.addEventListener("click", () => {
      state.revealPinyin = true;
      renderSentenceStage();
    });
    els.revealAllBtn.addEventListener("click", () => {
      state.revealChars = true;
      state.revealPinyin = true;
      state.revealGloss = true;
      state.showTranslation = true;
      renderSentenceStage();
      renderTranslationBox();
    });

    // Primary audio & navigation
    els.playSentenceBtn.addEventListener("click", playCurrentSentence);
    els.playWordByWordBtn.addEventListener("click", playWordByWord);
    els.stopSpeechBtn.addEventListener("click", stopSpeech);
    els.prevSentenceBtn.addEventListener("click", () => loadSentence(state.currentIndex - 1));
    els.nextSentenceBtn.addEventListener("click", () => loadSentence(state.currentIndex + 1));

    // Clicking blurred translation reveals it
    els.naturalTranslation.addEventListener("click", () => {
      if (!state.showTranslation) {
        state.showTranslation = true;
        renderTranslationBox();
      }
    });

    // Save all characters in sentence
    els.markAllLearnedBtn.addEventListener("click", () => {
      const sentence = getCurrentSentence();
      if (!sentence) return;
      let added = 0;
      sentence.words.forEach((w) => {
        if (!w.chars) return;
        w.chars.forEach((item) => {
          if (!isCharLearned(item.c)) {
            const canonical = CHAR_DICT[item.c];
            saveCharToLearned(
              {
                c: item.c,
                p: canonical ? canonical.p : item.p,
                t: canonical ? canonical.t : item.t,
                m: canonical ? canonical.m : item.m
              },
              true
            );
            added++;
          }
        });
      });
      refreshAfterProgressChange();
      showToast(
        added > 0
          ? `Saved ${added} character${added === 1 ? "" : "s"} to My Characters`
          : "All characters in this sentence are already saved"
      );
    });

    // Quickbar actions
    els.inspSpeakBtn.addEventListener("click", () => {
      if (state.selectedChar) speakText(state.selectedChar.c);
    });
    els.inspToggleLearnedBtn.addEventListener("click", () => {
      if (!state.selectedChar) return;
      const canonical = CHAR_DICT[state.selectedChar.c];
      toggleCharLearned({
        c: state.selectedChar.c,
        p: canonical ? canonical.p : state.selectedChar.p,
        t: canonical ? canonical.t : state.selectedChar.t,
        m: canonical ? canonical.m : state.selectedChar.m
      });
    });
    els.closeQuickbarBtn.addEventListener("click", () => {
      state.selectedChar = null;
      els.charQuickbar.classList.add("hidden");
      els.sentenceStage.querySelectorAll(".char-tile.selected").forEach((el) => el.classList.remove("selected"));
    });

    // Saved progress controls
    els.goToPracticeBtn.addEventListener("click", () => {
      document.querySelector('.nav-tab[data-tab="practice"]').click();
    });
    els.savedSearchInput.addEventListener("input", renderSavedCharacters);
    els.savedFilterStatus.addEventListener("change", renderSavedCharacters);
    els.savedSortBy.addEventListener("change", renderSavedCharacters);
    els.playAllSavedBtn.addEventListener("click", playAllSavedLoop);
    els.startFlashcardsBtn.addEventListener("click", startFlashcards);
    els.openAddCharModalBtn.addEventListener("click", () => openAddCharModal(""));
    els.exportProgressBtn.addEventListener("click", exportProgress);
    els.importProgressInput.addEventListener("change", (e) => {
      importProgress(e.target.files && e.target.files[0]);
      e.target.value = "";
    });

    // Flashcards
    els.closeFlashcardsBtn.addEventListener("click", () => {
      state.fcActive = false;
      els.flashcardPanel.classList.add("hidden");
    });
    els.flashcardAudioFirst.addEventListener("change", () => {
      state.fcAudioFirst = els.flashcardAudioFirst.checked;
      renderFlashcard();
    });
    els.fcSpeakBtn.addEventListener("click", () => {
      const item = state.fcList[state.fcIndex];
      if (item) speakText(item.char);
    });
    els.fcFlipBtn.addEventListener("click", revealFlashcard);
    els.fcNeedsReviewBtn.addEventListener("click", () => {
      const item = state.fcList[state.fcIndex];
      if (item && state.savedChars[item.char]) {
        state.savedChars[item.char].mastered = false;
        state.savedChars[item.char].reviews = (state.savedChars[item.char].reviews || 0) + 1;
        saveProgress();
        renderSavedCharacters();
      }
      nextFlashcard();
    });
    els.fcMasteredBtn.addEventListener("click", () => {
      const item = state.fcList[state.fcIndex];
      if (item && state.savedChars[item.char]) {
        state.savedChars[item.char].mastered = true;
        state.savedChars[item.char].reviews = (state.savedChars[item.char].reviews || 0) + 1;
        saveProgress();
        renderSavedCharacters();
      }
      nextFlashcard();
    });
    els.fcNextBtn.addEventListener("click", nextFlashcard);

    // Custom Live TTS Studio
    els.customSpeakBtn.addEventListener("click", () => {
      speakText((els.customTtsInput.value || "").trim(), { rate: state.rate });
    });
    els.customSpeakSlowBtn.addEventListener("click", () => {
      speakText((els.customTtsInput.value || "").trim(), { rate: 0.55 });
    });
    els.customStopBtn.addEventListener("click", stopSpeech);
    els.customTtsInput.addEventListener("input", renderCustomBreakdown);
    document.querySelectorAll(".chip-btn[data-sample]").forEach((btn) => {
      btn.addEventListener("click", () => {
        els.customTtsInput.value = btn.dataset.sample;
        renderCustomBreakdown();
        speakText(btn.dataset.sample);
      });
    });

    // Add Custom Character Modal
    els.closeAddCharModal.addEventListener("click", closeAddCharModal);
    els.cancelAddCharBtn.addEventListener("click", closeAddCharModal);
    els.addCharModal.addEventListener("click", (e) => {
      if (e.target === els.addCharModal) closeAddCharModal();
    });
    els.addCharForm.addEventListener("submit", (e) => {
      e.preventDefault();
      const ch = els.newCharInput.value.trim();
      const pinyin = els.newPinyinInput.value.trim();
      const tone = Number(els.newToneInput.value) || 5;
      const meaning = els.newMeaningInput.value.trim();
      if (!ch || !pinyin || !meaning) return;
      saveCharToLearned({ char: ch, pinyin, tone, meaning, custom: true });
      refreshAfterProgressChange();
      closeAddCharModal();
    });

    // Keyboard shortcuts (Practice tab)
    document.addEventListener("keydown", (e) => {
      const tag = (e.target && e.target.tagName) || "";
      if (tag === "INPUT" || tag === "TEXTAREA" || tag === "SELECT") return;
      if (state.activeTab !== "practice") return;

      if (e.code === "Space") {
        e.preventDefault();
        playCurrentSentence();
      } else if (e.key === "ArrowRight") {
        loadSentence(state.currentIndex + 1);
      } else if (e.key === "ArrowLeft") {
        loadSentence(state.currentIndex - 1);
      }
    });
  }

  // -------------------- Init --------------------
  function init() {
    loadStorage();
    document.body.classList.toggle("tone-colors-on", state.showTones);
    els.toggleTones.checked = state.showTones;
    els.globalSpeed.value = String(state.rate);
    if (els.audioEngineSelect) els.audioEngineSelect.value = state.audioEngine;

    populateTopics();
    bindEvents();
    loadVoices();

    if (speechSupported && typeof window.speechSynthesis.onvoiceschanged !== "undefined") {
      window.speechSynthesis.onvoiceschanged = loadVoices;
    }

    updateProgressMetrics();
    loadSentence(0);
    renderSavedCharacters();
    renderCustomBreakdown();
  }

  init();
})();
