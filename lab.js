/* ==========================================================================
   演歌大鑑（ENKA ARCHIVE）— 演歌の音階・こぶし体験ラボ（Web Audio API）
   --------------------------------------------------------------------------
   ヨナ抜き短音階・ヨナ抜き長音階・都節音階・琉球音階・西洋自然短音階を
   ブラウザ上で実際に鳴らし、「こぶし」「ビブラート（うなり）」の有無による
   響きの変化を耳と波形ビジュアルで体感できるオリジナル音楽学ラボです。
   ========================================================================== */

(function () {
  "use strict";

  const SCALES = {
    "yonanuki-minor": {
      id: "yonanuki-minor",
      name: "ヨナ抜き短音階",
      tag: "演歌の王道・哀愁",
      formula: "ラ・シ・ド・ミ・ファ（4音目と7音目を抜く）",
      desc: "古賀メロディから『津軽海峡・冬景色』『舟唄』『雪國』まで、日本の演歌で最も愛される5音音階。第4音（レ）と第7音（ソ）を抜くことで、切なくも懐かしい日本的情緒が生まれます。",
      notes: [
        { label: "ラ", solfege: "A3", midi: 57, deg: "Ⅰ" },
        { label: "シ", solfege: "B3", midi: 59, deg: "Ⅱ" },
        { label: "ド", solfege: "C4", midi: 60, deg: "Ⅲ" },
        { label: "ミ", solfege: "E4", midi: 64, deg: "Ⅴ" },
        { label: "ファ", solfege: "F4", midi: 65, deg: "Ⅵ" },
        { label: "ラ", solfege: "A4", midi: 69, deg: "Ⅰ'" },
        { label: "シ", solfege: "B4", midi: 71, deg: "Ⅱ'" },
        { label: "ド", solfege: "C5", midi: 72, deg: "Ⅲ'" }
      ]
    },
    "yonanuki-major": {
      id: "yonanuki-major",
      name: "ヨナ抜き長音階",
      tag: "望郷・祝祭・唱歌",
      formula: "ド・レ・ミ・ソ・ラ（ファとシを抜く）",
      desc: "『北国の春』『星影のワルツ』『東京だョおっ母さん』など、故郷への憧憬や温かな人情を描く名曲に多用される明るい5音音階。日本の唱歌・民謡とも深い繋がりがあります。",
      notes: [
        { label: "ド", solfege: "C4", midi: 60, deg: "Ⅰ" },
        { label: "レ", solfege: "D4", midi: 62, deg: "Ⅱ" },
        { label: "ミ", solfege: "E4", midi: 64, deg: "Ⅲ" },
        { label: "ソ", solfege: "G4", midi: 67, deg: "Ⅴ" },
        { label: "ラ", solfege: "A4", midi: 69, deg: "Ⅵ" },
        { label: "ド", solfege: "C5", midi: 72, deg: "Ⅰ'" },
        { label: "レ", solfege: "D5", midi: 74, deg: "Ⅱ'" },
        { label: "ミ", solfege: "E5", midi: 76, deg: "Ⅲ'" }
      ]
    },
    miyakobushi: {
      id: "miyakobushi",
      name: "都節音階（陰旋法）",
      tag: "三味線・情念・妖艶",
      formula: "ミ・ファ・ラ・シ・ド（半音下降の艶）",
      desc: "箏や三味線など近世邦楽に由来する音階。ファ→ミ、ド→シという半音の下行が強烈な和の緊張と艶を生み、『天城越え』『矢切の渡し』『夜桜お七』の妖艶な世界観を支えています。",
      notes: [
        { label: "ミ", solfege: "E3", midi: 52, deg: "Ⅰ" },
        { label: "ファ", solfege: "F3", midi: 53, deg: "♭Ⅱ" },
        { label: "ラ", solfege: "A3", midi: 57, deg: "Ⅳ" },
        { label: "シ", solfege: "B3", midi: 59, deg: "Ⅴ" },
        { label: "ド", solfege: "C4", midi: 60, deg: "♭Ⅵ" },
        { label: "ミ", solfege: "E4", midi: 64, deg: "Ⅰ'" },
        { label: "ファ", solfege: "F4", midi: 65, deg: "♭Ⅱ'" },
        { label: "ラ", solfege: "A4", midi: 69, deg: "Ⅳ'" }
      ]
    },
    ryukyu: {
      id: "ryukyu",
      name: "琉球音階",
      tag: "南国・島唄の情緒",
      formula: "ド・ミ・ファ・ソ・シ（ニロ抜き）",
      desc: "第2音（レ）と第6音（ラ）を抜いた沖縄・琉球圏固有の5音音階。三線の響きと相まって開放的かつ神秘的な情緒を生み、沖縄演歌や島唄歌謡に不可欠な響きです。",
      notes: [
        { label: "ド", solfege: "C4", midi: 60, deg: "Ⅰ" },
        { label: "ミ", solfege: "E4", midi: 64, deg: "Ⅲ" },
        { label: "ファ", solfege: "F4", midi: 65, deg: "Ⅳ" },
        { label: "ソ", solfege: "G4", midi: 67, deg: "Ⅴ" },
        { label: "シ", solfege: "B4", midi: 71, deg: "Ⅶ" },
        { label: "ド", solfege: "C5", midi: 72, deg: "Ⅰ'" },
        { label: "ミ", solfege: "E5", midi: 76, deg: "Ⅲ'" },
        { label: "ファ", solfege: "F5", midi: 77, deg: "Ⅳ'" }
      ]
    },
    "western-minor": {
      id: "western-minor",
      name: "西洋自然短音階（比較用）",
      tag: "比較・7音音階",
      formula: "ラ・シ・ド・レ・ミ・ファ・ソ・ラ",
      desc: "比較用の西洋7音短音階。ヨナ抜き短音階に第4音（レ）と第7音（ソ）を加えると、途端にポップスやクラシック寄りの響きに変化することを聴き比べてみてください。",
      notes: [
        { label: "ラ", solfege: "A3", midi: 57, deg: "Ⅰ" },
        { label: "シ", solfege: "B3", midi: 59, deg: "Ⅱ" },
        { label: "ド", solfege: "C4", midi: 60, deg: "Ⅲ" },
        { label: "レ", solfege: "D4", midi: 62, deg: "Ⅳ" },
        { label: "ミ", solfege: "E4", midi: 64, deg: "Ⅴ" },
        { label: "ファ", solfege: "F4", midi: 65, deg: "Ⅵ" },
        { label: "ソ", solfege: "G4", midi: 67, deg: "Ⅶ" },
        { label: "ラ", solfege: "A4", midi: 69, deg: "Ⅰ'" }
      ]
    }
  };

  // 著作権フリーのオリジナル演歌風モチーフ（学習用）
  const MOTIFS = {
    kaikyo: {
      scale: "yonanuki-minor",
      name: "海峡哀歌モチーフ",
      steps: [
        { idx: 0, dur: 0.48, kobushi: false },
        { idx: 2, dur: 0.42, kobushi: false },
        { idx: 3, dur: 0.72, kobushi: true },
        { idx: 4, dur: 0.36, kobushi: false },
        { idx: 3, dur: 0.62, kobushi: true },
        { idx: 2, dur: 0.38, kobushi: false },
        { idx: 1, dur: 0.46, kobushi: false },
        { idx: 0, dur: 0.95, kobushi: true }
      ]
    },
    bokyo: {
      scale: "yonanuki-major",
      name: "北国望郷モチーフ",
      steps: [
        { idx: 2, dur: 0.42, kobushi: false },
        { idx: 3, dur: 0.42, kobushi: false },
        { idx: 4, dur: 0.74, kobushi: true },
        { idx: 5, dur: 0.46, kobushi: false },
        { idx: 4, dur: 0.38, kobushi: false },
        { idx: 3, dur: 0.65, kobushi: true },
        { idx: 1, dur: 0.42, kobushi: false },
        { idx: 0, dur: 0.95, kobushi: false }
      ]
    },
    toge: {
      scale: "miyakobushi",
      name: "峠の情念モチーフ",
      steps: [
        { idx: 5, dur: 0.45, kobushi: false },
        { idx: 6, dur: 0.56, kobushi: true },
        { idx: 5, dur: 0.52, kobushi: false },
        { idx: 4, dur: 0.46, kobushi: true },
        { idx: 3, dur: 0.68, kobushi: true },
        { idx: 2, dur: 0.42, kobushi: false },
        { idx: 1, dur: 0.48, kobushi: false },
        { idx: 0, dur: 0.98, kobushi: true }
      ]
    }
  };

  function midiToFreq(midi) {
    return 440 * Math.pow(2, (midi - 69) / 12);
  }

  function initEnkaLab() {
    const scaleTabsEl = document.getElementById("lab-scale-tabs");
    const keyboardEl = document.getElementById("lab-keyboard");
    const scaleTitleEl = document.getElementById("lab-scale-title");
    const scaleFormulaEl = document.getElementById("lab-scale-formula");
    const scaleDescEl = document.getElementById("lab-scale-desc");
    const kobushiToggle = document.getElementById("lab-kobushi-toggle");
    const vibratoSlider = document.getElementById("lab-vibrato-slider");
    const vibratoValEl = document.getElementById("lab-vibrato-val");
    const voiceSelect = document.getElementById("lab-voice-select");
    const motifBtns = document.querySelectorAll("[data-motif]");
    const stopBtn = document.getElementById("lab-stop-btn");
    const canvas = document.getElementById("lab-wave-canvas");
    const statusText = document.getElementById("lab-play-status");

    if (!scaleTabsEl || !keyboardEl || !canvas) return;

    let currentScaleId = "yonanuki-minor";
    let kobushiEnabled = true;
    let vibratoDepth = 60;
    let voiceType = "vocal";
    let audioCtx = null;
    let analyser = null;
    let masterGain = null;
    let motifTimers = [];
    let activeOscNodes = [];
    let rafId = null;

    function ensureAudio() {
      if (!audioCtx) {
        const AudioCtor = window.AudioContext || window.webkitAudioContext;
        if (!AudioCtor) return null;
        audioCtx = new AudioCtor();
        analyser = audioCtx.createAnalyser();
        analyser.fftSize = 1024;
        masterGain = audioCtx.createGain();
        masterGain.gain.value = 0.72;
        masterGain.connect(analyser);
        analyser.connect(audioCtx.destination);
        startVisualizer();
      }
      if (audioCtx.state === "suspended") {
        audioCtx.resume();
      }
      return audioCtx;
    }

    function stopAllMotifs() {
      motifTimers.forEach((t) => window.clearTimeout(t));
      motifTimers = [];
      activeOscNodes.forEach((n) => {
        try {
          n.stop();
        } catch (_) {}
      });
      activeOscNodes = [];
      keyboardEl.querySelectorAll(".lab-key.is-active").forEach((k) => k.classList.remove("is-active"));
      motifBtns.forEach((b) => b.classList.remove("is-playing"));
      if (statusText) statusText.textContent = "鍵盤を押すか、演歌フレーズを試奏して音階とこぶしを体験できます";
    }

    function playNote(midi, durationSec, forceKobushi) {
      const ctx = ensureAudio();
      if (!ctx) return;

      const now = ctx.currentTime;
      const dur = durationSec || 0.78;
      const baseFreq = midiToFreq(midi);
      const useKobushi = forceKobushi !== undefined ? forceKobushi && kobushiEnabled : kobushiEnabled;

      const osc = ctx.createOscillator();
      const subOsc = ctx.createOscillator();
      const filter = ctx.createBiquadFilter();
      const gain = ctx.createGain();
      const subGain = ctx.createGain();

      if (voiceType === "shamisen") {
        osc.type = "sawtooth";
        subOsc.type = "triangle";
        filter.type = "lowpass";
        filter.frequency.setValueAtTime(2400, now);
        filter.frequency.exponentialRampToValueAtTime(520, now + dur);
        subGain.gain.value = 0.25;
      } else if (voiceType === "shakuhachi") {
        osc.type = "triangle";
        subOsc.type = "sine";
        filter.type = "bandpass";
        filter.frequency.setValueAtTime(baseFreq * 1.9, now);
        filter.Q.value = 1.4;
        subGain.gain.value = 0.45;
      } else {
        // Vocal / Enka Lead
        osc.type = "sawtooth";
        subOsc.type = "triangle";
        filter.type = "lowpass";
        filter.frequency.setValueAtTime(1650, now);
        filter.Q.value = 2.6;
        subGain.gain.value = 0.42;
      }

      osc.frequency.setValueAtTime(baseFreq, now);
      subOsc.frequency.setValueAtTime(baseFreq * 0.5, now);

      // しゃくり（出だしをわずかに下からすくい上げる）+ こぶし（素早い上下装飾）
      if (useKobushi) {
        const up = baseFreq * Math.pow(2, 2 / 12); // 全音上
        const dip = baseFreq * Math.pow(2, -1 / 12); // 半音下
        osc.frequency.setValueAtTime(baseFreq * Math.pow(2, -1.2 / 12), now);
        osc.frequency.linearRampToValueAtTime(baseFreq, now + 0.055);
        // こぶしの装飾揺れ
        osc.frequency.setValueAtTime(baseFreq, now + 0.14);
        osc.frequency.linearRampToValueAtTime(up, now + 0.195);
        osc.frequency.linearRampToValueAtTime(baseFreq, now + 0.255);
        osc.frequency.linearRampToValueAtTime(dip, now + 0.305);
        osc.frequency.linearRampToValueAtTime(baseFreq, now + 0.37);
      }

      // ビブラート（うなり）LFO
      let lfo = null;
      if (vibratoDepth > 4 && voiceType !== "shamisen") {
        lfo = ctx.createOscillator();
        const lfoGain = ctx.createGain();
        lfo.frequency.setValueAtTime(5.6, now);
        const maxCentsHz = baseFreq * (vibratoDepth / 100) * 0.022;
        lfoGain.gain.setValueAtTime(0, now);
        lfoGain.gain.linearRampToValueAtTime(maxCentsHz, now + Math.min(0.28, dur * 0.45));
        lfo.connect(lfoGain);
        lfoGain.connect(osc.frequency);
        lfo.start(now);
        lfo.stop(now + dur + 0.12);
        activeOscNodes.push(lfo);
      }

      // 音量エンベロープ
      gain.gain.setValueAtTime(0.0001, now);
      if (voiceType === "shamisen") {
        gain.gain.linearRampToValueAtTime(0.42, now + 0.012);
        gain.gain.exponentialRampToValueAtTime(0.001, now + dur + 0.08);
      } else {
        gain.gain.linearRampToValueAtTime(0.32, now + 0.055);
        gain.gain.setValueAtTime(0.28, now + Math.max(0.12, dur - 0.14));
        gain.gain.exponentialRampToValueAtTime(0.001, now + dur + 0.1);
      }

      osc.connect(filter);
      subOsc.connect(subGain);
      subGain.connect(filter);
      filter.connect(gain);
      gain.connect(masterGain);

      osc.start(now);
      subOsc.start(now);
      osc.stop(now + dur + 0.12);
      subOsc.stop(now + dur + 0.12);

      activeOscNodes.push(osc, subOsc);
      osc.onended = () => {
        activeOscNodes = activeOscNodes.filter((n) => n !== osc && n !== subOsc && n !== lfo);
      };
    }

    function renderScaleTabs() {
      scaleTabsEl.innerHTML = Object.values(SCALES)
        .map(
          (sc) => `
          <button
            type="button"
            class="lab-scale-tab ${sc.id === currentScaleId ? "is-active" : ""}"
            data-scale="${sc.id}"
            aria-pressed="${sc.id === currentScaleId}"
          >
            <span class="lab-scale-tab-name">${sc.name}</span>
            <span class="lab-scale-tab-tag">${sc.tag}</span>
          </button>
        `
        )
        .join("");

      scaleTabsEl.querySelectorAll("[data-scale]").forEach((btn) => {
        btn.addEventListener("click", () => {
          stopAllMotifs();
          currentScaleId = btn.dataset.scale;
          renderScaleTabs();
          renderKeyboard();
        });
      });
    }

    function renderKeyboard() {
      const sc = SCALES[currentScaleId];
      if (!sc) return;
      if (scaleTitleEl) scaleTitleEl.textContent = sc.name;
      if (scaleFormulaEl) scaleFormulaEl.textContent = sc.formula;
      if (scaleDescEl) scaleDescEl.textContent = sc.desc;

      keyboardEl.innerHTML = sc.notes
        .map(
          (n, idx) => `
          <button
            type="button"
            class="lab-key"
            data-key-idx="${idx}"
            data-midi="${n.midi}"
            aria-label="${n.label}（${n.solfege}）を鳴らす"
          >
            <span class="lab-key-deg">${n.deg}</span>
            <span class="lab-key-jp">${n.label}</span>
            <span class="lab-key-en">${n.solfege}</span>
          </button>
        `
        )
        .join("");

      keyboardEl.querySelectorAll(".lab-key").forEach((keyEl) => {
        keyEl.addEventListener("pointerdown", () => {
          const midi = Number(keyEl.dataset.midi);
          keyEl.classList.add("is-active");
          playNote(midi, 0.82, true);
          if (statusText) {
            const label = keyEl.querySelector(".lab-key-jp").textContent;
            const en = keyEl.querySelector(".lab-key-en").textContent;
            statusText.textContent = `発音中：${sc.name}「${label}（${en}）」${kobushiEnabled ? "・こぶしON" : "・こぶしOFF"}`;
          }
          window.setTimeout(() => keyEl.classList.remove("is-active"), 340);
        });
      });
    }

    function playMotif(motifId, triggerBtn) {
      stopAllMotifs();
      const motif = MOTIFS[motifId];
      if (!motif) return;

      currentScaleId = motif.scale;
      renderScaleTabs();
      renderKeyboard();

      const sc = SCALES[motif.scale];
      if (triggerBtn) triggerBtn.classList.add("is-playing");
      if (statusText) {
        statusText.textContent = `自動試奏中：「${motif.name}」（${sc.name} / こぶし${kobushiEnabled ? "ON" : "OFF"}）`;
      }

      let offsetMs = 40;
      motif.steps.forEach((step) => {
        const note = sc.notes[step.idx];
        const t = window.setTimeout(() => {
          const keyEl = keyboardEl.querySelector(`[data-key-idx="${step.idx}"]`);
          keyboardEl.querySelectorAll(".lab-key.is-active").forEach((k) => k.classList.remove("is-active"));
          if (keyEl) keyEl.classList.add("is-active");
          playNote(note.midi, step.dur * 0.96, step.kobushi);
        }, offsetMs);
        motifTimers.push(t);
        offsetMs += Math.round(step.dur * 1000);
      });

      const endTimer = window.setTimeout(() => {
        keyboardEl.querySelectorAll(".lab-key.is-active").forEach((k) => k.classList.remove("is-active"));
        if (triggerBtn) triggerBtn.classList.remove("is-playing");
        if (statusText) statusText.textContent = `「${motif.name}」の試奏が完了しました — こぶしON/OFFを切り替えて聴き比べてみてください`;
      }, offsetMs + 160);
      motifTimers.push(endTimer);
    }

    function drawIdleCanvas() {
      const ctx2d = canvas.getContext("2d");
      if (!ctx2d) return;
      const dpr = window.devicePixelRatio || 1;
      const rect = canvas.getBoundingClientRect();
      const w = Math.max(280, Math.floor(rect.width * dpr));
      const h = Math.max(90, Math.floor(rect.height * dpr));
      if (canvas.width !== w || canvas.height !== h) {
        canvas.width = w;
        canvas.height = h;
      }

      const isDark = document.documentElement.getAttribute("data-theme") === "dark";
      ctx2d.clearRect(0, 0, w, h);

      // Subtle staff lines
      ctx2d.strokeStyle = isDark ? "rgba(244,237,226,0.10)" : "rgba(31,25,22,0.09)";
      ctx2d.lineWidth = 1 * dpr;
      for (let i = 1; i <= 3; i++) {
        const y = (h / 4) * i;
        ctx2d.beginPath();
        ctx2d.moveTo(0, y);
        ctx2d.lineTo(w, y);
        ctx2d.stroke();
      }

      // Stylized kobushi wave guide
      ctx2d.strokeStyle = isDark ? "rgba(214,169,84,0.55)" : "rgba(164,36,42,0.52)";
      ctx2d.lineWidth = 2 * dpr;
      ctx2d.beginPath();
      for (let x = 0; x <= w; x += 2) {
        const p = x / w;
        const env = Math.sin(p * Math.PI);
        const kob = kobushiEnabled ? Math.sin(p * Math.PI * 16) * 0.35 * Math.exp(-Math.pow((p - 0.38) * 7, 2)) : 0;
        const vib = Math.sin(p * Math.PI * 26) * (vibratoDepth / 100) * 0.16 * p;
        const y = h * 0.5 - (Math.sin(p * Math.PI * 2.5) * 0.14 + kob + vib) * h * env;
        if (x === 0) ctx2d.moveTo(x, y);
        else ctx2d.lineTo(x, y);
      }
      ctx2d.stroke();
    }

    function startVisualizer() {
      if (rafId) window.cancelAnimationFrame(rafId);
      const buffer = new Uint8Array(analyser.fftSize);

      function render() {
        rafId = window.requestAnimationFrame(render);
        const ctx2d = canvas.getContext("2d");
        if (!ctx2d || !analyser) return;

        const dpr = window.devicePixelRatio || 1;
        const rect = canvas.getBoundingClientRect();
        const w = Math.max(280, Math.floor(rect.width * dpr));
        const h = Math.max(90, Math.floor(rect.height * dpr));
        if (canvas.width !== w || canvas.height !== h) {
          canvas.width = w;
          canvas.height = h;
        }

        analyser.getByteTimeDomainData(buffer);
        const isDark = document.documentElement.getAttribute("data-theme") === "dark";
        ctx2d.clearRect(0, 0, w, h);

        // Staff lines
        ctx2d.strokeStyle = isDark ? "rgba(244,237,226,0.09)" : "rgba(31,25,22,0.08)";
        ctx2d.lineWidth = 1 * dpr;
        for (let i = 1; i <= 3; i++) {
          const y = (h / 4) * i;
          ctx2d.beginPath();
          ctx2d.moveTo(0, y);
          ctx2d.lineTo(w, y);
          ctx2d.stroke();
        }

        // Check signal energy
        let peak = 0;
        for (let i = 0; i < buffer.length; i++) {
          peak = Math.max(peak, Math.abs(buffer[i] - 128));
        }

        if (peak < 1.5) {
          drawIdleCanvas();
          return;
        }

        ctx2d.strokeStyle = isDark ? "#E06D65" : "#A4242A";
        ctx2d.lineWidth = 2.2 * dpr;
        ctx2d.beginPath();
        const slice = w / buffer.length;
        for (let i = 0; i < buffer.length; i++) {
          const v = (buffer[i] - 128) / 128;
          const y = h * 0.5 + v * h * 0.44;
          const x = i * slice;
          if (i === 0) ctx2d.moveTo(x, y);
          else ctx2d.lineTo(x, y);
        }
        ctx2d.stroke();
      }
      render();
    }

    if (kobushiToggle) {
      kobushiToggle.addEventListener("change", () => {
        kobushiEnabled = kobushiToggle.checked;
        if (!analyser) drawIdleCanvas();
      });
    }

    if (vibratoSlider) {
      vibratoSlider.addEventListener("input", () => {
        vibratoDepth = Number(vibratoSlider.value);
        if (vibratoValEl) vibratoValEl.textContent = `${vibratoDepth}%`;
        if (!analyser) drawIdleCanvas();
      });
    }

    if (voiceSelect) {
      voiceSelect.addEventListener("change", () => {
        voiceType = voiceSelect.value;
      });
    }

    motifBtns.forEach((btn) => {
      btn.addEventListener("click", () => {
        playMotif(btn.dataset.motif, btn);
      });
    });

    if (stopBtn) {
      stopBtn.addEventListener("click", stopAllMotifs);
    }

    renderScaleTabs();
    renderKeyboard();
    drawIdleCanvas();
    window.addEventListener("resize", () => {
      if (!analyser) drawIdleCanvas();
    });
  }

  window.initEnkaLab = initEnkaLab;
})();
