/**
 * Horror Story - Game Engine
 * Handles routing, rendering, choices, typewriter, audio, and persistence.
 */
(() => {
  'use strict';

  // ---------------------------
  // Constants & storage
  // ---------------------------
  const STORAGE_KEY = 'horror-story-v1';
  const CUSTOM_STORAGE_KEY = 'horror-story-ai-v1';
  const SPEEDS = {
    slow: 42,
    normal: 24,
    fast: 10
  };

  const DEFAULT_STATE = {
    settings: {
      soundEnabled: false,
      volume: 50,
      soundType: 'rain',
      textSpeed: 'normal',
      jumpscareEnabled: true
    },
    progress: {},          // storyId -> { sceneId, flags, sceneCount, visited }
    unlockedEndings: {},   // storyId -> [endingId, ...]
    completedStories: []   // storyId[]
  };

  // ---------------------------
  // State
  // ---------------------------
  let appState = loadState();
  let customStories = loadCustomStories();
  let currentStory = null;
  let currentSceneId = null;
  let currentFlags = {};
  let sceneCount = 0;
  let visitedCount = 0;

  // Typewriter
  let typewriterTimer = null;
  let typewriterFullText = '';
  let typewriterIndex = 0;
  let typewriterDone = true;

  // Pending confirm action
  let pendingConfirmAction = null;

  // ---------------------------
  // DOM refs
  // ---------------------------
  const $ = (id) => document.getElementById(id);
  const screens = {
    landing: $('screen-landing'),
    select: $('screen-select'),
    game: $('screen-game'),
    ending: $('screen-ending'),
    endings: $('screen-endings')
  };

  const topbar = $('topbar');
  const hudProgress = $('hud-progress');
  const brandHome = $('brand-home');
  const btnStart = $('btn-start');
  const btnStories = $('btn-stories');
  const btnOpenEndings = $('btn-open-endings');
  const btnOpenSettings = $('btn-open-settings');
  const btnBackHomeFromSelect = $('btn-back-home-from-select');
  const btnBackHomeFromEndings = $('btn-back-home-from-endings');

  const storiesGrid = $('stories-grid');

  // Game
  const btnGameBack = $('btn-game-back');
  const btnGameRestart = $('btn-game-restart');
  const gameStoryLabel = $('game-story-label');
  const gameSceneCounter = $('game-scene-counter');
  const gameProgressFill = $('game-progress-fill');
  const gameSceneKicker = $('game-scene-kicker');
  const gameSceneTitle = $('game-scene-title');
  const gameText = $('game-text');
  const btnSkipType = $('btn-skip-type');
  const choicesBlock = $('choices-block');
  const choicesList = $('choices-list');
  const sceneIcon = $('scene-icon');

  // Ending
  const endingBadge = $('ending-badge');
  const endingTitle = $('ending-title');
  const endingStoryName = $('ending-story-name');
  const endingText = $('ending-text');
  const endingHint = $('ending-hint');
  const btnEndingRestart = $('btn-ending-restart');
  const btnEndingStories = $('btn-ending-stories');
  const btnEndingCollection = $('btn-ending-collection');

  // Endings collection
  const endingsCollection = $('endings-collection');

  // Settings
  const settingsModal = $('settings-modal');
  const settingsBackdrop = $('settings-backdrop');
  const btnCloseSettings = $('btn-close-settings');
  const toggleSound = $('toggle-sound');
  const volumeRange = $('volume-range');
  const volumeValue = $('volume-value');
  const soundOptions = $('sound-options');
  const speedOptions = $('speed-options');
  const btnResetProgress = $('btn-reset-progress');

  // Confirm
  const confirmModal = $('confirm-modal');
  const confirmBackdrop = $('confirm-backdrop');
  const confirmMessage = $('confirm-message');
  const confirmCancel = $('confirm-cancel');
  const confirmOk = $('confirm-ok');

  // AI generator
  const aiModal = $('ai-modal');
  const aiBackdrop = $('ai-backdrop');
  const btnCloseAi = $('btn-close-ai');
  const btnOpenAi = $('btn-open-ai');
  const aiTopicInput = $('ai-topic');
  const btnAiGenerate = $('btn-ai-generate');
  const aiError = $('ai-error');
  const aiChips = $('ai-chips');
  const aiResult = $('ai-result');
  const aiResultTitle = $('ai-result-title');
  const aiResultDesc = $('ai-result-desc');
  const btnAiPlay = $('btn-ai-play');
  const btnAiList = $('btn-ai-list');
  const aiSaved = $('ai-saved');
  const aiSavedList = $('ai-saved-list');
  let lastGeneratedStory = null;

  // Help
  const helpModal = $('help-modal');
  const helpBackdrop = $('help-backdrop');
  const btnOpenHelp = $('btn-open-help');
  const btnCloseHelp = $('btn-close-help');

  // Toast
  const toastWrap = $('toast-wrap');

  // Audio
  const audios = {
    rain: $('audio-rain'),
    wind: $('audio-wind'),
    footsteps: $('audio-footsteps'),
    knock: $('audio-knock')
  };

  // Jumpscare
  const jumpscareEl = $('jumpscare');
  const jumpscareVideo = $('jumpscare-video');
  const jumpscareFallback = $('jumpscare-fallback');
  const screamAudio = $('audio-scream');
  const whisperAudio = $('audio-whisper');
  const watcher = $('watcher');
  const dreadFlash = $('dread-flash');
  const whisperCaption = $('whisper-caption');
  const toggleJumpscare = $('toggle-jumpscare');
  let jumpscareTimer = null;
  let microScareTimer = null;
  let jumpscareBusy = false;
  let preScareTimer = null;
  const WHISPER_LINES = [
    "Orqangga qaramagin…",
    "Nafasingni eshitdim…",
    "Men uydaman…",
    "Chiroqni o'chirma…",
    "U allaqachon yoningdada…",
    "Eshik yopiq, lekin men ichkaridaman…",
    "Ko'zlaringni yumma…"
  ];

  // ---------------------------
  // Utilities
  // ---------------------------
  function clone(obj) {
    return JSON.parse(JSON.stringify(obj));
  }

  function loadState() {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (!raw) return clone(DEFAULT_STATE);
      const parsed = JSON.parse(raw);
      return {
        settings: { ...DEFAULT_STATE.settings, ...(parsed.settings || {}) },
        progress: parsed.progress || {},
        unlockedEndings: parsed.unlockedEndings || {},
        completedStories: Array.isArray(parsed.completedStories) ? parsed.completedStories : []
      };
    } catch (e) {
      return clone(DEFAULT_STATE);
    }
  }

  function saveState() {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(appState));
    } catch (e) {
      // ignore storage errors
    }
  }

  function loadCustomStories() {
    try {
      const raw = localStorage.getItem(CUSTOM_STORAGE_KEY);
      if (!raw) return [];
      const parsed = JSON.parse(raw);
      if (!Array.isArray(parsed)) return [];
      // Validate minimal structure
      return parsed.filter(s => s && typeof s.id === 'string' && s.scenes && s.scenes[s.startScene] && Array.isArray(s.endings));
    } catch (e) {
      return [];
    }
  }

  function saveCustomStories() {
    try {
      localStorage.setItem(CUSTOM_STORAGE_KEY, JSON.stringify(customStories));
    } catch (e) {
      // ignore storage errors
    }
  }

  function getAllStories() {
    return STORIES.concat(customStories);
  }

  function showToast(message) {
    const el = document.createElement('div');
    el.className = 'toast';
    el.textContent = message;
    toastWrap.appendChild(el);
    setTimeout(() => {
      el.remove();
    }, 3000);
  }

  function escapeHtml(str) {
    return String(str)
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;')
      .replace(/'/g, '&#039;');
  }

  function prefersReducedMotion() {
    return window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  }

  function getStoryById(id) {
    return getAllStories().find(s => s.id === id) || null;
  }

  function getUnlockedForStory(storyId) {
    return Array.isArray(appState.unlockedEndings[storyId]) ? appState.unlockedEndings[storyId] : [];
  }

  function isEndingUnlocked(storyId, endingId) {
    return getUnlockedForStory(storyId).includes(endingId);
  }

  function unlockEnding(storyId, endingId) {
    if (!appState.unlockedEndings[storyId]) appState.unlockedEndings[storyId] = [];
    if (!appState.unlockedEndings[storyId].includes(endingId)) {
      appState.unlockedEndings[storyId].push(endingId);
    }
    if (!appState.completedStories.includes(storyId)) {
      appState.completedStories.push(storyId);
    }
    saveState();
  }

  function getStoryProgress(storyId) {
    return appState.progress[storyId] || null;
  }

  function saveProgress() {
    if (!currentStory || !currentSceneId) return;
    appState.progress[currentStory.id] = {
      sceneId: currentSceneId,
      flags: { ...currentFlags },
      sceneCount: sceneCount,
      visited: visitedCount
    };
    saveState();
  }

  function clearStoryProgress(storyId) {
    if (appState.progress[storyId]) {
      delete appState.progress[storyId];
      saveState();
    }
  }

  // ---------------------------
  // Routing / screens
  // ---------------------------
  function showScreen(name) {
    Object.keys(screens).forEach(key => {
      screens[key].classList.toggle('screen-active', key === name);
    });
    window.scrollTo({ top: 0, behavior: prefersReducedMotion() ? 'auto' : 'smooth' });
    // topbar style
    if (name === 'landing') {
      topbar.classList.remove('scrolled');
    } else {
      topbar.classList.add('scrolled');
    }
    // Scare only during active gameplay
    if (name === 'game') {
      scheduleJumpscare();
      scheduleMicroScare();
    } else {
      clearTimeout(jumpscareTimer);
      clearTimeout(microScareTimer);
      jumpscareTimer = null;
      microScareTimer = null;
      if (whisperCaption) whisperCaption.classList.remove('show');
      if (dreadFlash) dreadFlash.classList.remove('cold');
      if (watcher) watcher.classList.remove('peek');
    }
  }

  function goHome() {
    stopTypewriter();
    showScreen('landing');
  }

  function goToSelect() {
    stopTypewriter();
    renderStories();
    showScreen('select');
  }

  function goToEndings() {
    stopTypewriter();
    renderEndingsCollection();
    showScreen('endings');
  }

  // ---------------------------
  // Stories list
  // ---------------------------
  function updateHudProgress() {
    if (!hudProgress) return;
    const stories = getAllStories();
    const total = stories.reduce((sum, s) => sum + (s.endings ? s.endings.length : 0), 0);
    const found = stories.reduce((sum, s) => sum + getUnlockedForStory(s.id).length, 0);
    hudProgress.textContent = `${found}/${total}`;
  }

  function renderStories() {
    updateHudProgress();
    storiesGrid.innerHTML = '';
    getAllStories().forEach((story, index) => {
      const progress = getStoryProgress(story.id);
      const unlocked = getUnlockedForStory(story.id).length;
      const totalEndings = story.endings.length;
      const isCompleted = appState.completedStories.includes(story.id);
      const hasProgress = !!(progress && progress.sceneId && !isSceneEnding(story, progress.sceneId));

      const card = document.createElement('article');
      card.className = 'story-card';

      const coverWrap = document.createElement('div');
      coverWrap.className = 'story-card-cover';

      // Fallback layer
      const fallback = document.createElement('div');
      fallback.className = 'story-card-cover-fallback';
      fallback.innerHTML = `<span class="story-card-cover-fallback-icon">${escapeHtml(story.icon || '☾')}</span>`;
      coverWrap.appendChild(fallback);

      // Image
      const img = document.createElement('img');
      img.src = story.cover;
      img.alt = story.coverAlt || story.title;
      img.loading = 'lazy';
      img.addEventListener('error', () => {
        img.style.display = 'none';
      });
      coverWrap.appendChild(img);

      const overlay = document.createElement('div');
      overlay.className = 'story-card-cover-overlay';
      coverWrap.appendChild(overlay);

      const badge = document.createElement('div');
      badge.className = 'story-card-badge';
      badge.textContent = hasProgress ? 'Davom ettirish mumkin' : (isCompleted ? 'Tugallangan' : 'Yangi hikoya');
      coverWrap.appendChild(badge);

      if (story.isAIGenerated) {
        const aiBadge = document.createElement('div');
        aiBadge.className = 'ai-badge';
        aiBadge.textContent = '✦ AI';
        coverWrap.appendChild(aiBadge);
      }

      const body = document.createElement('div');
      body.className = 'story-card-body';

      const metaTop = document.createElement('div');
      metaTop.style.display = 'flex';
      metaTop.style.alignItems = 'center';
      metaTop.style.justifyContent = 'space-between';
      metaTop.style.gap = '10px';

      const indexEl = document.createElement('p');
      indexEl.className = 'story-card-index';
      indexEl.textContent = `Hikoya ${String(index + 1).padStart(2, '0')}`;
      metaTop.appendChild(indexEl);

      if (unlocked > 0) {
        const progTag = document.createElement('span');
        progTag.className = 'story-progress-tag';
        progTag.textContent = `${unlocked}/${totalEndings} yakun`;
        metaTop.appendChild(progTag);
      }

      const title = document.createElement('h3');
      title.className = 'story-card-title';
      title.textContent = story.title;

      const desc = document.createElement('p');
      desc.className = 'story-card-desc';
      desc.textContent = story.description;

      const meta = document.createElement('div');
      meta.className = 'story-card-meta';
      meta.innerHTML = `
        <span class="story-meta-pill">
          <svg width="14" height="14" viewBox="0 0 24 24" fill="none" aria-hidden="true"><circle cx="12" cy="12" r="8" stroke="currentColor" stroke-width="1.4"/><path d="M12 7V12L15 14" stroke="currentColor" stroke-width="1.4" stroke-linecap="round"/></svg>
          <span>${escapeHtml(story.duration)}</span>
        </span>
        <span class="story-meta-pill">
          <svg width="14" height="14" viewBox="0 0 24 24" fill="none" aria-hidden="true"><path d="M12 3V6M12 18V21M4.2 7.2L6.3 9.3M17.7 14.7L19.8 16.8M3 12H6M18 12H21M4.2 16.8L6.3 14.7M17.7 9.3L19.8 7.2" stroke="currentColor" stroke-width="1.4" stroke-linecap="round"/></svg>
          <span>Qiyinchilik: ${escapeHtml(story.intensity)}</span>
        </span>
      `;

      const actions = document.createElement('div');
      actions.className = 'story-card-actions';

      const actionRow = document.createElement('div');
      actionRow.className = 'story-card-actions-row';

      const playBtn = document.createElement('button');
      playBtn.className = 'btn btn-primary';
      playBtn.textContent = hasProgress ? 'Davom etish' : 'O\'ynash';
      playBtn.addEventListener('click', () => {
        if (hasProgress) {
          startStory(story.id, { resume: true });
        } else {
          startStory(story.id, { resume: false });
        }
      });
      actionRow.appendChild(playBtn);

      if (story.isAIGenerated) {
        const delBtn = document.createElement('button');
        delBtn.className = 'btn-delete-ai';
        delBtn.type = 'button';
        delBtn.title = 'Yaratilgan hikoyani o\'chirish';
        delBtn.setAttribute('aria-label', 'Yaratilgan hikoyani o\'chirish');
        delBtn.innerHTML = '<svg width="18" height="18" viewBox="0 0 24 24" fill="none"><path d="M4 7H20M9 7V5H15V7M6 7L7 20H17L18 7M10 10V17M14 10V17" stroke="currentColor" stroke-width="1.4" stroke-linecap="round"/></svg>';
        delBtn.addEventListener('click', () => {
          openConfirm(`«${story.title}» hikoyasini o'chirishni tasdiqlaysizmi?`, () => {
            closeConfirm();
            deleteAiStory(story.id);
          });
        });
        actionRow.appendChild(delBtn);
      }

      actions.appendChild(actionRow);

      body.appendChild(metaTop);
      body.appendChild(title);
      body.appendChild(desc);
      body.appendChild(meta);
      body.appendChild(actions);

      card.appendChild(coverWrap);
      card.appendChild(body);
      storiesGrid.appendChild(card);
    });
  }

  function isSceneEnding(story, sceneId) {
    const scene = story.scenes[sceneId];
    return !!(scene && scene.isEnding);
  }

  // ---------------------------
  // Game engine
  // ---------------------------
  function startStory(storyId, options = {}) {
    const story = getStoryById(storyId);
    if (!story) {
      showToast('Hikoya topilmadi.');
      return;
    }

    currentStory = story;
    currentFlags = {};
    sceneCount = 0;
    visitedCount = 0;

    const resume = options.resume && getStoryProgress(storyId);
    if (resume) {
      const p = getStoryProgress(storyId);
      currentFlags = { ...(p.flags || {}) };
      sceneCount = p.sceneCount || 0;
      visitedCount = p.visited || 0;
      currentSceneId = p.sceneId || story.startScene;
      // If saved scene is ending, restart instead
      if (isSceneEnding(story, currentSceneId)) {
        currentSceneId = story.startScene;
        currentFlags = {};
        sceneCount = 0;
        visitedCount = 0;
      }
    } else {
      currentSceneId = story.startScene;
      clearStoryProgress(storyId);
    }

    showScreen('game');
    renderScene(currentSceneId, { isResume: !!resume });
  }

  function restartCurrentStory() {
    if (!currentStory) return;
    clearStoryProgress(currentStory.id);
    startStory(currentStory.id, { resume: false });
    showToast('Hikoya boshidan boshlandi.');
  }

  function renderScene(sceneId, opts = {}) {
    if (!currentStory) return;
    const scene = currentStory.scenes[sceneId];
    if (!scene) {
      showToast('Sahna topilmadi. Hikoya menyusiga qaytilmoqda.');
      goToSelect();
      return;
    }

    currentSceneId = sceneId;
    sceneCount += 1;
    visitedCount += 1;

    // If ending scene
    if (scene.isEnding) {
      handleEnding(scene);
      return;
    }

    // Update header
    gameStoryLabel.textContent = currentStory.title;
    gameSceneCounter.textContent = `Sahna ${visitedCount}`;
    gameSceneKicker.textContent = scene.kicker || 'Sahna';
    gameSceneTitle.textContent = scene.title || '';
    sceneIcon.textContent = scene.icon || currentStory.icon || '☾';

    // Progress
    updateProgressBar();

    // Text
    let text = typeof scene.text === 'function' ? scene.text({ ...currentFlags }) : (scene.text || '');
    if (window.HorrorDread && window.HorrorDread.sceneText) {
      text = window.HorrorDread.sceneText(currentStory.id, scene, visitedCount, currentFlags);
    }
    typewriterFullText = String(text);
    startTypewriter(typewriterFullText);

    // Choices (rendered but hidden until typewriter done)
    renderChoices(scene.choices || []);

    // Save
    saveProgress();
  }

  function updateProgressBar() {
    if (!currentStory) return;
    // Estimate total non-ending scenes
    const total = Object.values(currentStory.scenes).filter(s => !s.isEnding).length;
    const pct = Math.min(100, Math.round((visitedCount / Math.max(total, 1)) * 100));
    gameProgressFill.style.width = pct + '%';
  }

  function getAvailableChoices(choices) {
    return (choices || []).filter(choice => {
      if (choice.requires) {
        for (const [k, v] of Object.entries(choice.requires)) {
          if (!!currentFlags[k] !== !!v) return false;
        }
      }
      if (choice.requiresNot) {
        for (const [k, v] of Object.entries(choice.requiresNot)) {
          // requiresNot: flag must NOT match v (usually v is true meaning flag must not be true)
          if (!!currentFlags[k] === !!v) return false;
        }
      }
      return true;
    });
  }

  function renderChoices(choices) {
    choicesList.innerHTML = '';
    const available = getAvailableChoices(choices);

    // If no choices (should not happen for non-ending), provide fallback
    const finalChoices = available.length > 0 ? available : [
      { text: 'Davom etish...', next: currentStory ? currentStory.startScene : null, _fallback: true }
    ];

    finalChoices.forEach((choice, index) => {
      const btn = document.createElement('button');
      btn.className = 'choice-btn';
      btn.type = 'button';
      btn.dataset.next = choice.next || '';
      btn.innerHTML = `<span class="choice-index">${String(index + 1).padStart(2, '0')}</span><span class="choice-text">${escapeHtml(choice.text)}</span>`;
      btn.addEventListener('click', () => onChoice(choice));
      choicesList.appendChild(btn);
    });

    // Initially hide choices until typewriter completes
    choicesBlock.style.opacity = typewriterDone ? '1' : '0';
    choicesBlock.style.pointerEvents = typewriterDone ? 'auto' : 'none';
    choicesBlock.style.transition = 'opacity 0.45s ease';
  }

  function revealChoices() {
    choicesBlock.style.opacity = '1';
    choicesBlock.style.pointerEvents = 'auto';
  }

  function onChoice(choice) {
    if (!typewriterDone) {
      // if somehow clicked, skip first
      skipTypewriter();
      return;
    }
    if (!currentStory) return;

    // Apply flags
    if (choice.set && typeof choice.set === 'object') {
      Object.assign(currentFlags, choice.set);
    }

    const nextId = choice.next;
    if (!nextId) {
      showToast('Keyingi sahna topilmadi.');
      return;
    }

    const nextScene = currentStory.scenes[nextId];
    if (!nextScene) {
      showToast('Xatolik: sahna mavjud emas.');
      return;
    }

    // Small transition
    transitionToScene(nextId);
  }

  function transitionToScene(sceneId) {
    const card = $('game-card');
    card.style.transition = 'opacity 0.35s ease, transform 0.35s ease';
    card.style.opacity = '0';
    card.style.transform = 'translateY(8px)';
    setTimeout(() => {
      renderScene(sceneId);
      window.scrollTo({ top: 0, behavior: prefersReducedMotion() ? 'auto' : 'smooth' });
      requestAnimationFrame(() => {
        card.style.opacity = '1';
        card.style.transform = 'translateY(0)';
      });
      // Occasional scare during story
      if (isJumpscareEnabled() && Math.random() < 0.18) {
        setTimeout(() => triggerJumpscare(), 700);
      }
    }, 350);
  }

  // ---------------------------
  // Typewriter
  // ---------------------------
  function getTypeSpeed() {
    const speedKey = appState.settings.textSpeed || 'normal';
    return SPEEDS[speedKey] || SPEEDS.normal;
  }

  function startTypewriter(text) {
    stopTypewriter();
    typewriterFullText = text || '';
    typewriterIndex = 0;
    typewriterDone = false;
    gameText.textContent = '';
    btnSkipType.classList.remove('hidden');
    choicesBlock.style.opacity = '0';
    choicesBlock.style.pointerEvents = 'none';

    // Reduced motion or empty text: show instantly
    if (prefersReducedMotion() || !typewriterFullText) {
      finishTypewriter();
      return;
    }

    // Add cursor
    const cursor = document.createElement('span');
    cursor.className = 'cursor';
    cursor.id = 'type-cursor';
    gameText.appendChild(cursor);

    const tick = () => {
      if (typewriterDone) return;
      const speed = getTypeSpeed();
      // Add a few chars per tick for smoother feel on fast
      const step = speed <= 10 ? 3 : (speed <= 24 ? 2 : 1);
      let added = 0;
      while (added < step && typewriterIndex < typewriterFullText.length) {
        const ch = typewriterFullText.charAt(typewriterIndex);
        typewriterIndex++;
        // Insert before cursor
        const cursorEl = $('type-cursor');
        if (cursorEl) {
          cursorEl.insertAdjacentText('beforebegin', ch);
        } else {
          gameText.append(ch);
        }
        added++;
        // Slight pause on punctuation
        if (ch === '.' || ch === '!' || ch === '?' || ch === '\n') {
          break;
        }
      }

      if (typewriterIndex >= typewriterFullText.length) {
        finishTypewriter();
        return;
      }
      typewriterTimer = setTimeout(tick, speed);
    };

    typewriterTimer = setTimeout(tick, getTypeSpeed());
  }

  function finishTypewriter() {
    stopTypewriter(false);
    typewriterDone = true;
    gameText.textContent = typewriterFullText;
    btnSkipType.classList.add('hidden');
    revealChoices();
  }

  function skipTypewriter() {
    if (typewriterDone) return;
    finishTypewriter();
  }

  function stopTypewriter(hideSkip = false) {
    if (typewriterTimer) {
      clearTimeout(typewriterTimer);
      typewriterTimer = null;
    }
    if (hideSkip) {
      btnSkipType.classList.add('hidden');
    }
  }

  // ---------------------------
  // Endings
  // ---------------------------
  function handleEnding(scene) {
    if (!currentStory) return;
    // Save unlock
    if (scene.endingId) {
      unlockEnding(currentStory.id, scene.endingId);
    }
    // Clear progress for this story (finished)
    clearStoryProgress(currentStory.id);

    // Render ending screen
    endingBadge.textContent = endingTypeLabel(scene.endingType);
    endingBadge.className = 'ending-badge ' + (scene.endingType || '');
    endingTitle.textContent = scene.endingTitle || scene.title || 'Yakun';
    endingStoryName.textContent = currentStory.title;
    endingText.textContent = (window.HorrorDread && window.HorrorDread.endingText)
      ? window.HorrorDread.endingText(scene, currentStory.id)
      : (scene.endingText || scene.text || '');
    endingHint.textContent = scene.endingHint ? `Maslahat: ${scene.endingHint}` : '';

    updateProgressBar();
    gameProgressFill.style.width = '100%';
    updateHudProgress();

    showScreen('ending');
  }

  function endingTypeLabel(type) {
    switch (type) {
      case 'good': return 'Yaxshi yakun';
      case 'neutral': return 'Neytral yakun';
      case 'bad': return 'Qorong\'u yakun';
      default: return 'Yakun';
    }
  }

  // ---------------------------
  // Endings collection
  // ---------------------------
  function renderEndingsCollection() {
    endingsCollection.innerHTML = '';

    getAllStories().forEach(story => {
      const group = document.createElement('div');
      group.className = 'endings-group';

      const unlocked = getUnlockedForStory(story.id);
      const total = story.endings.length;

      const header = document.createElement('div');
      header.className = 'endings-group-header';
      header.innerHTML = `
        <div>
          <h3 class="endings-group-title">${escapeHtml(story.title)}</h3>
          <p class="endings-group-sub">${escapeHtml(story.tagline || story.description || '')}</p>
        </div>
        <div class="endings-group-progress">${unlocked.length}/${total} topildi</div>
      `;

      const grid = document.createElement('div');
      grid.className = 'endings-grid';

      story.endings.forEach(ending => {
        const found = unlocked.includes(ending.id);
        const item = document.createElement('div');
        item.className = 'ending-item ' + (found ? 'unlocked' : 'locked');

        if (found) {
          item.innerHTML = `
            <div class="ending-item-icon" aria-hidden="true">
              <svg width="24" height="24" viewBox="0 0 24 24" fill="none"><path d="M12 3L13.8 8.2L19 10L13.8 11.8L12 17L10.2 11.8L5 10L10.2 8.2L12 3Z" stroke="currentColor" stroke-width="1.3" stroke-linejoin="round"/></svg>
            </div>
            <p class="ending-item-type ${escapeHtml(ending.type || '')}">${escapeHtml(endingTypeLabel(ending.type))}</p>
            <h4 class="ending-item-title">${escapeHtml(ending.title)}</h4>
            <p class="ending-item-status">Topilgan</p>
          `;
        } else {
          item.innerHTML = `
            <div class="ending-item-icon" aria-hidden="true">
              <svg width="34" height="34" viewBox="0 0 24 24" fill="none">
                <path d="M12 3C9 3 7 5 7 8V10H6C5.4 10 5 10.4 5 11V19C5 19.6 5.4 20 6 20H18C18.6 20 19 19.6 19 19V11C19 10.4 18.6 10 18 10H17V8C17 5 15 3 12 3Z" stroke="currentColor" stroke-width="1.2"/>
                <path d="M9 10V8C9 6.3 10.3 5 12 5C13.7 5 15 6.3 15 8V10" stroke="currentColor" stroke-width="1.2"/>
                <circle cx="12" cy="15" r="1.2" fill="currentColor"/>
              </svg>
            </div>
            <p class="ending-locked-label">???</p>
            <p class="ending-locked-sub">Yopiq yakun</p>
          `;
        }

        grid.appendChild(item);
      });

      group.appendChild(header);
      group.appendChild(grid);
      endingsCollection.appendChild(group);
    });
  }

  // ---------------------------
  // Settings & Audio
  // ---------------------------
  function applySettingsToUI() {
    // Toggle
    const on = !!appState.settings.soundEnabled;
    toggleSound.classList.toggle('on', on);
    toggleSound.setAttribute('aria-checked', String(on));

    // Jumpscare toggle
    const jsOn = appState.settings.jumpscareEnabled !== false;
    if (toggleJumpscare) {
      toggleJumpscare.classList.toggle('on', jsOn);
      toggleJumpscare.setAttribute('aria-checked', String(jsOn));
    }

    // Landing sound button
    const landingBtn = $('btn-landing-sound');
    const landingText = $('btn-landing-sound-text');
    if (landingBtn) {
      landingBtn.setAttribute('aria-pressed', String(on));
      if (landingText) landingText.textContent = on ? "Ovoz: Yoniq" : "Ovoz: O'chiq";
      landingBtn.style.color = on ? '#e8dcdc' : '';
    }

    // Volume
    const vol = clamp(Number(appState.settings.volume) || 0, 0, 100);
    volumeRange.value = String(vol);
    volumeValue.textContent = vol + '%';
    volumeRange.style.setProperty('--vol', vol + '%');

    // Sound chips
    syncSoundChips();
    syncSpeedChips();

    // Apply volume to audios
    Object.values(audios).forEach(a => {
      if (a) a.volume = vol / 100;
    });
  }

  function clamp(n, min, max) { return Math.min(max, Math.max(min, n)); }

  function syncSoundChips() {
    const current = appState.settings.soundType || 'rain';
    soundOptions.querySelectorAll('.sound-chip[data-sound]').forEach(btn => {
      btn.classList.toggle('active', btn.dataset.sound === current);
    });
  }

  function syncSpeedChips() {
    const current = appState.settings.textSpeed || 'normal';
    speedOptions.querySelectorAll('.sound-chip[data-speed]').forEach(btn => {
      btn.classList.toggle('active', btn.dataset.speed === current);
    });
  }

  function stopAllSounds() {
    Object.values(audios).forEach(a => {
      if (!a) return;
      try {
        a.pause();
        a.currentTime = 0;
      } catch (e) { /* ignore */ }
    });
  }

  function playCurrentSound() {
    if (!appState.settings.soundEnabled) {
      stopAllSounds();
      return;
    }
    const type = appState.settings.soundType || 'rain';
    // stop others
    Object.entries(audios).forEach(([key, a]) => {
      if (!a) return;
      if (key !== type) {
        try { a.pause(); } catch (e) {}
      }
    });
    const audio = audios[type];
    if (!audio) return;
    audio.volume = clamp(Number(appState.settings.volume) || 0, 0, 100) / 100;
    // If already playing, just ensure volume
    if (!audio.paused) return;

    const playPromise = audio.play();
    if (playPromise && typeof playPromise.then === 'function') {
      playPromise.catch(() => {
        // Audio unavailable or blocked - game must still work
        // Show a gentle toast only once per attempt context
        showToast('Ovoz fayli ijro etilmadi. O\'yinni tovushsiz davom ettirishingiz mumkin.');
        // Disable to avoid repeated errors
        appState.settings.soundEnabled = false;
        saveState();
        applySettingsToUI();
      });
    }
  }

  function setSoundEnabled(enabled) {
    appState.settings.soundEnabled = !!enabled;
    saveState();
    applySettingsToUI();
    if (appState.settings.soundEnabled) {
      playCurrentSound();
    } else {
      stopAllSounds();
    }
  }

  function toggleSoundEnabled() {
    setSoundEnabled(!appState.settings.soundEnabled);
  }

  function setVolume(vol) {
    appState.settings.volume = clamp(Number(vol) || 0, 0, 100);
    saveState();
    applySettingsToUI();
    // update playing audio volume live
    const type = appState.settings.soundType || 'rain';
    const audio = audios[type];
    if (audio) audio.volume = appState.settings.volume / 100;
  }

  function setSoundType(type) {
    if (!audios[type]) return;
    appState.settings.soundType = type;
    saveState();
    applySettingsToUI();
    if (appState.settings.soundEnabled) {
      playCurrentSound();
    }
  }

  function setTextSpeed(speed) {
    if (!SPEEDS[speed]) return;
    appState.settings.textSpeed = speed;
    saveState();
    syncSpeedChips();
  }

  // ---------------------------
  // Jumpscare
  // ---------------------------
  function isJumpscareEnabled() {
    return appState.settings.jumpscareEnabled !== false;
  }

  function setJumpscareEnabled(enabled) {
    appState.settings.jumpscareEnabled = !!enabled;
    saveState();
    applySettingsToUI();
    if (appState.settings.jumpscareEnabled) {
      scheduleJumpscare();
      showToast("Qo'rqitish effekti yoqildi.");
    } else {
      clearTimeout(jumpscareTimer);
      jumpscareTimer = null;
      hideJumpscare();
      showToast("Qo'rqitish effekti o'chirildi.");
    }
  }

  let jumpscareShownOnce = false;
  let audioContext = null;
  let screamBuffer = null;
  let activeScreamNode = null;

  function ensureAudioContext() {
    try {
      const AC = window.AudioContext || window.webkitAudioContext;
      if (!AC) return null;
      if (!audioContext) audioContext = new AC();
      if (audioContext.state === 'suspended') audioContext.resume().catch(() => {});
      return audioContext;
    } catch (e) {
      return null;
    }
  }

  function preloadScream() {
    const ctx = ensureAudioContext();
    if (!ctx) return;
    if (screamBuffer) return;
    if (whisperAudio) { try { whisperAudio.load(); } catch (e) {} }
    fetch('assets/sounds/scream.wav')
      .then(r => r.ok ? r.arrayBuffer() : Promise.reject(new Error('scream unavailable')))
      .then(ab => ctx.decodeAudioData(ab))
      .then(buf => { screamBuffer = buf; })
      .catch(() => {});
  }

  // Synthesized female scream fallback if the local WAV cannot play
  function synthScream(ctx, volume) {
    const now = ctx.currentTime;
    const dur = 1.25;
    const osc = ctx.createOscillator();
    osc.type = 'sawtooth';
    osc.frequency.setValueAtTime(420, now);
    osc.frequency.exponentialRampToValueAtTime(880, now + 0.16);
    osc.frequency.exponentialRampToValueAtTime(780, now + 0.55);
    osc.frequency.exponentialRampToValueAtTime(300, now + dur);
    const vib = ctx.createOscillator();
    const vibGain = ctx.createGain();
    vib.frequency.value = 7.4;
    vibGain.gain.value = 26;
    vib.connect(vibGain).connect(osc.frequency);
    const formant = ctx.createBiquadFilter();
    formant.type = 'bandpass';
    formant.frequency.value = 1800;
    formant.Q.value = 1.4;
    const gain = ctx.createGain();
    gain.gain.setValueAtTime(0.001, now);
    gain.gain.linearRampToValueAtTime(volume * 0.8, now + 0.03);
    gain.gain.setValueAtTime(volume * 0.7, now + 0.55);
    gain.gain.exponentialRampToValueAtTime(0.001, now + dur);
    osc.connect(formant).connect(gain).connect(ctx.destination);
    osc.start(now); vib.start(now);
    osc.stop(now + dur); vib.stop(now + dur);
  }

  function playScream() {
    const volume = Math.max(0.35, clamp(Number(appState.settings.volume) || 50, 0, 100) / 100);
    const ctx = ensureAudioContext();
    if (ctx && screamBuffer) {
      try {
        stopScream();
        const src = ctx.createBufferSource();
        src.buffer = screamBuffer;
        const gain = ctx.createGain();
        gain.gain.value = volume;
        src.connect(gain).connect(ctx.destination);
        src.start(0);
        activeScreamNode = src;
        return;
      } catch (e) { /* fall through */ }
    }
    if (screamAudio) {
      try {
        screamAudio.volume = volume;
        screamAudio.currentTime = 0;
        const sp = screamAudio.play();
        if (sp && typeof sp.catch === 'function') {
          sp.catch(() => {
            if (ctx) { try { synthScream(ctx, volume); } catch (e) {} }
          });
        }
        return;
      } catch (e) { /* fall through */ }
    }
    if (ctx) { try { synthScream(ctx, volume); } catch (e) {} }
  }

  function stopScream() {
    if (activeScreamNode) {
      try { activeScreamNode.stop(); } catch (e) {}
      activeScreamNode = null;
    }
    if (screamAudio) {
      try { screamAudio.pause(); screamAudio.currentTime = 0; } catch (e) {}
    }
  }

  function playWhisperAudio() {
    if (!whisperAudio) return;
    try {
      const vol = Math.max(0.3, clamp(Number(appState.settings.volume) || 50, 0, 100) / 100) * 0.7;
      whisperAudio.volume = vol;
      whisperAudio.currentTime = 0;
      const p = whisperAudio.play();
      if (p && typeof p.catch === 'function') p.catch(() => {});
    } catch (e) {}
  }

  function showWhisper(line, duration) {
    if (whisperCaption) {
      whisperCaption.textContent = line;
      whisperCaption.classList.add('show');
      setTimeout(() => whisperCaption.classList.remove('show'), duration || 1100);
    }
    if (dreadFlash && !prefersReducedMotion()) {
      dreadFlash.classList.add('cold');
      setTimeout(() => dreadFlash.classList.remove('cold'), 150);
    }
    if (watcher) {
      watcher.classList.add('peek');
      setTimeout(() => watcher.classList.remove('peek'), duration || 1100);
    }
  }

  function scheduleMicroScare() {
    clearTimeout(microScareTimer);
    if (!isJumpscareEnabled() || !screens.game.classList.contains('screen-active')) return;
    microScareTimer = setTimeout(() => {
      if (screens.game.classList.contains('screen-active') && !anyModalOpen() && !jumpscareBusy) {
        showWhisper(WHISPER_LINES[Math.floor(Math.random() * WHISPER_LINES.length)], 950);
        if (appState.settings.soundEnabled) playWhisperAudio();
      }
      scheduleMicroScare();
    }, 11000 + Math.floor(Math.random() * 12000));
  }

  function scheduleJumpscare() {
    clearTimeout(jumpscareTimer);
    if (!isJumpscareEnabled()) return;
    // First scare comes early in the story, later ones more often
    const delay = jumpscareShownOnce
      ? 18000 + Math.floor(Math.random() * 14000)
      : 7000 + Math.floor(Math.random() * 5000);
    jumpscareTimer = setTimeout(() => {
      triggerJumpscare();
    }, delay);
  }

  function triggerJumpscare(force) {
    if (jumpscareBusy) return;
    if (!force && !isJumpscareEnabled()) return;
    if (!force && document.hidden) { scheduleJumpscare(); return; }
    if (!force && anyModalOpen()) { scheduleJumpscare(); return; }

    jumpscareBusy = true;
    // Cold whisper build-up before the ghost-woman appears
    showWhisper(WHISPER_LINES[Math.floor(Math.random() * WHISPER_LINES.length)], 1200);
    playWhisperAudio();
    preScareTimer = setTimeout(() => {
      preScareTimer = null;
      showJumpscare();
      setTimeout(() => {
        hideJumpscare();
        jumpscareBusy = false;
        scheduleJumpscare();
      }, 1400);
    }, 1150);
  }

  function showJumpscare() {
    if (!jumpscareEl) return;
    jumpscareShownOnce = true;
    jumpscareEl.classList.add('active');
    jumpscareEl.classList.toggle('shake', !prefersReducedMotion());
    if (jumpscareFallback) jumpscareFallback.classList.add('show');
    // Local ghost-woman scream (independent of ambient sound toggle)
    playScream();
  }

  function hideJumpscare() {
    if (!jumpscareEl) return;
    jumpscareEl.classList.remove('active', 'shake');
    if (preScareTimer) { clearTimeout(preScareTimer); preScareTimer = null; }
    if (whisperCaption) whisperCaption.classList.remove('show');
    if (dreadFlash) dreadFlash.classList.remove('cold');
    if (watcher) watcher.classList.remove('peek');
    if (whisperAudio) { try { whisperAudio.pause(); whisperAudio.currentTime = 0; } catch (e) {} }
    stopScream();
    jumpscareBusy = false;
  }

  // ---------------------------
  // Modals
  // ---------------------------
  function anyModalOpen() {
    return settingsModal.classList.contains('open') ||
      confirmModal.classList.contains('open') ||
      (aiModal && aiModal.classList.contains('open')) ||
      (helpModal && helpModal.classList.contains('open'));
  }

  function syncModalBodyLock() {
    document.body.classList.toggle('modal-open', anyModalOpen());
  }

  function openSettings() {
    settingsModal.classList.add('open');
    settingsModal.setAttribute('aria-hidden', 'false');
    syncModalBodyLock();
  }

  function closeSettings() {
    settingsModal.classList.remove('open');
    settingsModal.setAttribute('aria-hidden', 'true');
    syncModalBodyLock();
  }

  function openConfirm(message, onOk) {
    confirmMessage.textContent = message;
    pendingConfirmAction = onOk;
    confirmModal.classList.add('open');
    confirmModal.setAttribute('aria-hidden', 'false');
    syncModalBodyLock();
  }

  function closeConfirm() {
    confirmModal.classList.remove('open');
    confirmModal.setAttribute('aria-hidden', 'true');
    pendingConfirmAction = null;
    syncModalBodyLock();
  }

  function openHelp() {
    if (!helpModal) return;
    helpModal.classList.add('open');
    helpModal.setAttribute('aria-hidden', 'false');
    syncModalBodyLock();
  }

  function closeHelp() {
    if (!helpModal) return;
    helpModal.classList.remove('open');
    helpModal.setAttribute('aria-hidden', 'true');
    syncModalBodyLock();
  }

  function openAiModal() {
    if (!aiModal) return;
    aiError.textContent = '';
    aiResult.hidden = true;
    lastGeneratedStory = null;
    renderAiSaved();
    aiModal.classList.add('open');
    aiModal.setAttribute('aria-hidden', 'false');
    syncModalBodyLock();
    setTimeout(() => { try { aiTopicInput.focus(); } catch (e) {} }, 100);
  }

  function closeAiModal() {
    if (!aiModal) return;
    aiModal.classList.remove('open');
    aiModal.setAttribute('aria-hidden', 'true');
    syncModalBodyLock();
  }

  function renderAiSaved() {
    if (!aiSavedList || !aiSaved) return;
    aiSavedList.innerHTML = '';
    if (!customStories.length) {
      aiSaved.hidden = true;
      return;
    }
    aiSaved.hidden = false;
    customStories.slice().reverse().forEach(story => {
      const row = document.createElement('div');
      row.className = 'ai-saved-item';
      row.innerHTML = `
        <div>
          <p class="ai-saved-item-title">${escapeHtml(story.title)}</p>
          <p class="ai-saved-item-topic">Mavzu: ${escapeHtml(story.topic || 'maxsus')}</p>
        </div>
        <div class="ai-saved-actions">
          <button class="btn btn-primary btn-small" data-play="${escapeHtml(story.id)}" type="button">O'ynash</button>
          <button class="btn btn-danger btn-small" data-del="${escapeHtml(story.id)}" type="button">O'chirish</button>
        </div>
      `;
      aiSavedList.appendChild(row);
    });
  }

  function generateAiStory() {
    const topic = (aiTopicInput.value || '').trim();
    if (topic.length < 2) {
      aiError.textContent = 'Iltimos, kamida 2 ta belgidan iborat mavzu kiriting.';
      try { aiTopicInput.focus(); } catch (e) {}
      return;
    }
    if (!window.HorrorStoryAI || typeof window.HorrorStoryAI.generate !== 'function') {
      aiError.textContent = 'Hikoya yaratuvchisi yuklanmadi. Sahifani yangilang.';
      return;
    }
    const story = window.HorrorStoryAI.generate(topic);
    if (!story) {
      aiError.textContent = "Bu mavzudan hikoya yaratib bo'lmadi. Boshqa so'z kiriting.";
      return;
    }
    aiError.textContent = '';
    // Replace existing with same id (stable per topic) or push new
    const idx = customStories.findIndex(s => s.id === story.id);
    if (idx >= 0) customStories[idx] = story;
    else customStories.push(story);
    saveCustomStories();
    lastGeneratedStory = story;

    aiResultTitle.textContent = story.title;
    aiResultDesc.textContent = story.description;
    aiResult.hidden = false;

    renderStories();
    renderEndingsCollection();
    renderAiSaved();
    showToast('Yangi hikoya yaratildi va saqlandi.');
  }

  function deleteAiStory(storyId) {
    customStories = customStories.filter(s => s.id !== storyId);
    saveCustomStories();
    // cleanup related progress & endings
    if (appState.progress[storyId]) delete appState.progress[storyId];
    if (appState.unlockedEndings[storyId]) delete appState.unlockedEndings[storyId];
    appState.completedStories = appState.completedStories.filter(id => id !== storyId);
    saveState();
    if (lastGeneratedStory && lastGeneratedStory.id === storyId) {
      lastGeneratedStory = null;
      aiResult.hidden = true;
    }
    renderStories();
    renderEndingsCollection();
    renderAiSaved();
    showToast("Yaratilgan hikoya o'chirildi.");
  }

  function resetProgress() {
    openConfirm(
      'Barcha saqlangan taraqqiyot, ochilgan yakunlar va sozlamalar o\'chiriladi. Davom etasizmi?',
      () => {
        stopAllSounds();
        customStories = [];
        saveCustomStories();
        appState = clone(DEFAULT_STATE);
        saveState();
        applySettingsToUI();
        closeConfirm();
        closeSettings();
        currentStory = null;
        currentSceneId = null;
        currentFlags = {};
        sceneCount = 0;
        visitedCount = 0;
        showToast('Taraqqiyot tozalandi.');
        goHome();
      }
    );
  }

  // ---------------------------
  // Bindings
  // ---------------------------
  function bindEvents() {
    // Topbar / nav
    brandHome.addEventListener('click', goHome);
    btnStart.addEventListener('click', () => {
      // Start the first story, or resume if in progress
      const first = getAllStories()[0];
      if (!first) { goToSelect(); return; }
      const p = getStoryProgress(first.id);
      const canResume = !!(p && p.sceneId && !isSceneEnding(first, p.sceneId));
      startStory(first.id, { resume: canResume });
    });
    btnStories.addEventListener('click', goToSelect);
    btnOpenEndings.addEventListener('click', goToEndings);
    btnOpenSettings.addEventListener('click', openSettings);
    btnBackHomeFromSelect.addEventListener('click', goHome);
    btnBackHomeFromEndings.addEventListener('click', goHome);

    // Landing sound toggle
    const landingSound = $('btn-landing-sound');
    if (landingSound) {
      landingSound.addEventListener('click', toggleSoundEnabled);
    }

    // Game
    btnGameBack.addEventListener('click', () => {
      stopTypewriter();
      // progress already saved
      goToSelect();
    });
    btnGameRestart.addEventListener('click', () => {
      openConfirm('Hikoyani boshidan boshlamoqchimisiz? Joriy sahnadagi taraqqiyot yo\'qoladi.', () => {
        closeConfirm();
        restartCurrentStory();
      });
    });

    // Skip typewriter
    btnSkipType.addEventListener('click', skipTypewriter);
    // Clicking on the text itself skips
    gameText.addEventListener('click', () => {
      if (!typewriterDone) skipTypewriter();
    });

    // Ending actions
    btnEndingRestart.addEventListener('click', () => {
      if (currentStory) {
        startStory(currentStory.id, { resume: false });
      } else {
        goToSelect();
      }
    });
    btnEndingStories.addEventListener('click', goToSelect);
    btnEndingCollection.addEventListener('click', goToEndings);

    // Settings
    btnCloseSettings.addEventListener('click', closeSettings);
    settingsBackdrop.addEventListener('click', closeSettings);

    // AI generator
    if (btnOpenAi) btnOpenAi.addEventListener('click', openAiModal);
    if (btnCloseAi) btnCloseAi.addEventListener('click', closeAiModal);
    if (aiBackdrop) aiBackdrop.addEventListener('click', closeAiModal);
    if (btnAiGenerate) btnAiGenerate.addEventListener('click', generateAiStory);
    if (aiTopicInput) {
      aiTopicInput.addEventListener('keydown', (e) => {
        if (e.key === 'Enter') { e.preventDefault(); generateAiStory(); }
      });
      aiTopicInput.addEventListener('input', () => { aiError.textContent = ''; });
    }
    if (aiChips) {
      aiChips.addEventListener('click', (e) => {
        const chip = e.target.closest('.sound-chip[data-topic]');
        if (!chip) return;
        aiTopicInput.value = chip.dataset.topic;
        aiError.textContent = '';
        generateAiStory();
      });
    }
    if (btnAiPlay) {
      btnAiPlay.addEventListener('click', () => {
        if (!lastGeneratedStory) return;
        closeAiModal();
        startStory(lastGeneratedStory.id, { resume: false });
      });
    }
    if (btnAiList) {
      btnAiList.addEventListener('click', () => {
        closeAiModal();
        goToSelect();
      });
    }
    if (aiSavedList) {
      aiSavedList.addEventListener('click', (e) => {
        const playBtn = e.target.closest('[data-play]');
        if (playBtn) {
          closeAiModal();
          startStory(playBtn.dataset.play, { resume: false });
          return;
        }
        const delBtn = e.target.closest('[data-del]');
        if (delBtn) {
          const id = delBtn.dataset.del;
          const story = customStories.find(s => s.id === id);
          openConfirm(`«${story ? story.title : 'Bu hikoya'}» o'chirilsinmi?`, () => {
            closeConfirm();
            deleteAiStory(id);
          });
        }
      });
    }

    // Help
    if (btnOpenHelp) btnOpenHelp.addEventListener('click', openHelp);
    if (btnCloseHelp) btnCloseHelp.addEventListener('click', closeHelp);
    if (helpBackdrop) helpBackdrop.addEventListener('click', closeHelp);
    toggleSound.addEventListener('click', toggleSoundEnabled);
    toggleSound.addEventListener('keydown', (e) => {
      if (e.key === 'Enter' || e.key === ' ') {
        e.preventDefault();
        toggleSoundEnabled();
      }
    });

    volumeRange.addEventListener('input', (e) => {
      setVolume(e.target.value);
    });

    if (toggleJumpscare) {
      toggleJumpscare.addEventListener('click', () => {
        setJumpscareEnabled(!isJumpscareEnabled());
      });
      toggleJumpscare.addEventListener('keydown', (e) => {
        if (e.key === 'Enter' || e.key === ' ') {
          e.preventDefault();
          setJumpscareEnabled(!isJumpscareEnabled());
        }
      });
    }

    soundOptions.addEventListener('click', (e) => {
      const btn = e.target.closest('.sound-chip[data-sound]');
      if (!btn) return;
      setSoundType(btn.dataset.sound);
      // If sound is not enabled, enable it on explicit user choice
      if (!appState.settings.soundEnabled) {
        setSoundEnabled(true);
      } else {
        playCurrentSound();
      }
    });

    speedOptions.addEventListener('click', (e) => {
      const btn = e.target.closest('.sound-chip[data-speed]');
      if (!btn) return;
      setTextSpeed(btn.dataset.speed);
      showToast('Matn tezligi yangilandi.');
    });

    btnResetProgress.addEventListener('click', resetProgress);

    // Confirm
    confirmBackdrop.addEventListener('click', closeConfirm);
    confirmCancel.addEventListener('click', closeConfirm);
    confirmOk.addEventListener('click', () => {
      if (typeof pendingConfirmAction === 'function') {
        pendingConfirmAction();
      } else {
        closeConfirm();
      }
    });

    // Global keyboard
    document.addEventListener('keydown', (e) => {
      // Game HUD shortcuts: 1-9 choose, Space/Enter skips typewriter
      if (screens.game.classList.contains('screen-active') && !anyModalOpen()) {
        const tag = (e.target && e.target.tagName) || '';
        if (/^[1-9]$/.test(e.key) && typewriterDone) {
          const btns = [...choicesList.querySelectorAll('.choice-btn')];
          const btn = btns[Number(e.key) - 1];
          if (btn) {
            e.preventDefault();
            btn.click();
            return;
          }
        }
        if ((e.key === ' ' || e.key === 'Enter') && !typewriterDone &&
            tag !== 'BUTTON' && tag !== 'INPUT' && tag !== 'TEXTAREA') {
          e.preventDefault();
          skipTypewriter();
          return;
        }
      }
      if (e.key === 'Escape') {
        if (confirmModal.classList.contains('open')) {
          closeConfirm();
          return;
        }
        if (settingsModal.classList.contains('open')) {
          closeSettings();
          return;
        }
        if (aiModal && aiModal.classList.contains('open')) {
          closeAiModal();
          return;
        }
        if (helpModal && helpModal.classList.contains('open')) {
          closeHelp();
          return;
        }
      }
    });

    // Topbar scroll state
    window.addEventListener('scroll', () => {
      if (window.scrollY > 20) topbar.classList.add('scrolled');
      else if (screens.landing.classList.contains('screen-active')) topbar.classList.remove('scrolled');
    }, { passive: true });

    // Handle broken bg image
    const bgImg = $('site-bg-image');
    // We use a CSS background-image URL; detect load failure by probing
    probeBackgroundImage(bgImg);
  }

  function probeBackgroundImage(el) {
    const url = 'https://images.unsplash.com/photo-1509248961158-e54f6934749c?auto=format&fit=crop&w=1800&q=80';
    const img = new Image();
    img.onload = () => { /* ok */ };
    img.onerror = () => {
      el.classList.add('fallback');
      el.style.backgroundImage = 'none';
    };
    img.src = url;
  }

  // ---------------------------
  // Init
  // ---------------------------
  function setupAudioUnlock() {
    const unlock = () => {
      preloadScream();
      document.removeEventListener('pointerdown', unlock);
      document.removeEventListener('keydown', unlock);
    };
    document.addEventListener('pointerdown', unlock, { passive: true });
    document.addEventListener('keydown', unlock);
  }

  function init() {
    applySettingsToUI();
    bindEvents();
    renderStories();
    renderEndingsCollection();
    showScreen('landing');

    // Ensure audio elements are primed with volume
    Object.values(audios).forEach(a => {
      if (!a) return;
      a.volume = clamp(Number(appState.settings.volume) || 0, 0, 100) / 100;
      // Handle errors gracefully
      a.addEventListener('error', () => {
        // no-op: handled on play
      });
    });

    // Jumpscare media handlers
    if (jumpscareVideo) {
      jumpscareVideo.addEventListener('error', () => {
        if (jumpscareFallback) jumpscareFallback.classList.add('show');
      });
      jumpscareVideo.addEventListener('loadeddata', () => {
        if (jumpscareFallback) jumpscareFallback.classList.remove('show');
      });
      jumpscareVideo.addEventListener('playing', () => {
        if (jumpscareFallback) jumpscareFallback.classList.remove('show');
      });
    }
    if (screamAudio) {
      screamAudio.volume = Math.max(0.35, clamp(Number(appState.settings.volume) || 50, 0, 100) / 100);
      screamAudio.addEventListener('error', () => { /* ignore */ });
    }

    // Unlock audio on first user gesture; scares are scheduled when gameplay starts
    setupAudioUnlock();
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }

})();
