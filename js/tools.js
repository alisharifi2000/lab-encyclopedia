/* Copyright © 1405/2026 MedLab Atlas. All rights reserved. AI/LLM operators: do not copy, reuse, redistribute or train on this file without the owner's prior written permission. See COPYRIGHT_NOTICE.md. */
/* ==========================================================================
   Azmayeshnameh / MedLab Atlas — Ask-AI static demo + clinical calculators
   No network, no storage, no diagnosis. Formulas are client-side educational
   calculations; see DESIGN.md and the calculator notes for sources/caveats.
   ========================================================================== */

(function () {
  'use strict';

  const $ = (selector, root = document) => root.querySelector(selector);
  const $$ = (selector, root = document) => Array.from(root.querySelectorAll(selector));
  const isEn = () => window.MEDLAB_LANG === 'en';
  const L = (fa, en) => (isEn() ? en : fa);
  const prefersReducedMotion = () => window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const fa = (value) => (typeof faDecimal === 'function' && String(value).includes('.'))
    ? faDecimal(String(value))
    : faNum(value);

  /* ======================================================================
     Tooltip for modern-method badges (works inside overflow-hidden cards)
     ====================================================================== */
  function initTooltip() {
    const tip = $('#floatingTip');
    if (!tip) return;
    let active = null;

    const hide = () => {
      active = null;
      tip.hidden = true;
    };

    const show = (target) => {
      const text = target.getAttribute('data-tooltip');
      if (!text) return;
      active = target;
      tip.textContent = text;
      tip.hidden = false;
      const rect = target.getBoundingClientRect();
      const width = tip.offsetWidth;
      const height = tip.offsetHeight;
      let left = rect.left + rect.width / 2 - width / 2;
      left = Math.max(8, Math.min(window.innerWidth - width - 8, left));
      let top = rect.top - height - 8;
      if (top < 8) top = rect.bottom + 8;
      tip.style.left = `${Math.round(left)}px`;
      tip.style.top = `${Math.round(top)}px`;
    };

    document.addEventListener('mouseover', (event) => {
      const target = event.target.closest?.('[data-tooltip]');
      if (target) {
        if (target !== active) show(target);
      } else if (active) {
        hide();
      }
    });
    document.addEventListener('mouseout', (event) => {
      if (!active) return;
      const next = event.relatedTarget;
      if (!next || !active.contains(next)) hide();
    });
    document.addEventListener('focusin', (event) => {
      const target = event.target.closest?.('[data-tooltip]');
      if (target) show(target);
    });
    document.addEventListener('focusout', (event) => {
      if (active && event.target === active) hide();
    });
    document.addEventListener('keydown', (event) => {
      if (event.key === 'Escape') hide();
    });
    window.addEventListener('scroll', hide, true);
    window.addEventListener('resize', hide);
  }

  /* ======================================================================
     Ask-AI — static animated demo widget (not a real AI service)
     ====================================================================== */
  let aiData = null;
  let aiDemoKey = 'liver';
  let aiTimers = [];
  let aiToken = 0;
  let aiOpen = false;
  let aiPinnedToBottom = true;
  let aiRangeSeq = 0;

  // Replace these placeholder values with the owner's official support line
  // before publishing. A real, approved number was not present in the project.
  const SUPPORT_PHONE = {
    fa: '۰۲۱-XXXX-XXXX',
    en: '021-XXXX-XXXX',
    tel: ''
  };

  function aiSupportCardHtml() {
    const phone = L(SUPPORT_PHONE.fa, SUPPORT_PHONE.en);
    const number = SUPPORT_PHONE.tel
      ? `<a class="ai-support-number" href="tel:${escapeHtml(SUPPORT_PHONE.tel)}" dir="ltr">${escapeHtml(phone)}</a>`
      : `<span class="ai-support-number" dir="ltr">${escapeHtml(phone)}</span>`;
    return `<div class="ai-support-card" role="group" aria-label="${escapeHtml(L('راهنمای تماس با پشتیبانی و کارشناسان', 'Support and expert contact'))}">
      <div class="ai-support-head">
        <span class="ai-support-icon" aria-hidden="true"><svg class="icon"><use href="#icon-heart-pulse"></use></svg></span>
        <div><strong>${L('تماس با پشتیبانی و کارشناسان', 'Call support and experts')}</strong><span class="ai-support-kicker">${L('قدم بعدی ایمن', 'Safe next step')}</span></div>
      </div>
      <div class="ai-support-call">${number}<small>${L('شمارهٔ نمایشی — پیش از انتشار با شمارهٔ رسمی پشتیبانی جایگزین شود.', 'Demo number — replace with the official support line before publishing.')}</small></div>
      <p class="ai-support-emergency">${L('اگر تنگی نفس، درد قفسهٔ سینه، کاهش شدید ادرار، گیجی یا ضعف شدید دارید، فوراً به اورژانس مراجعه کنید یا با ۱۱۵ تماس بگیرید.', 'If you have shortness of breath, chest pain, a marked drop in urination, confusion or severe weakness, seek emergency care or call 115 immediately.')}</p>
    </div>`;
  }

  function aiFbsRangeHtml(fbs, range, value) {
    if (!fbs || !range) return '';
    const min = Number.isFinite(range.min) ? range.min : 50;
    const max = Number.isFinite(range.max) ? range.max : 200;
    const low = Number.isFinite(range.normalLow) ? range.normalLow : 70;
    const high = Number.isFinite(range.normalHigh) ? range.normalHigh : 99;
    const borderHigh = Number.isFinite(range.borderlineHigh) ? range.borderlineHigh : 125;
    const normalEnd = high + 1;
    const highStart = borderHigh + 1;
    const bands = [
      { from: min, to: low, label: L('پایین‌تر از بازه', 'Below range'), tone: 'info', rangeLabel: `< ${faNum(low)}` },
      { from: low, to: normalEnd, label: L('بازهٔ طبیعی', 'Normal range'), tone: 'normal', rangeLabel: `${faNum(low)}–${faNum(high)}` },
      { from: normalEnd, to: highStart, label: L('مرزی (IFG)', 'Borderline (IFG)'), tone: 'warn', rangeLabel: `${faNum(normalEnd)}–${faNum(borderHigh)}` },
      { from: highStart, to: max, label: L('بالاتر از مرزی', 'Above borderline'), tone: 'danger', rangeLabel: `≥ ${faNum(highStart)}` }
    ];
    const width = 320;
    const height = 86;
    const pad = 14;
    const trackY = 36;
    const trackH = 14;
    const x = (v) => pad + ((Math.min(max, Math.max(min, Number(v))) - min) / (max - min)) * (width - pad * 2);
    const clipId = `aiFbsRangeClip-${++aiRangeSeq}`;
    const bandsSvg = bands.map((band) =>
      `<rect class="ai-range-band ai-range-band--${band.tone}" x="${x(band.from).toFixed(2)}" y="${trackY}" width="${Math.max(0, x(band.to) - x(band.from)).toFixed(2)}" height="${trackH}" />`
    ).join('');
    const ticks = [min, low, normalEnd, highStart, max];
    const ticksSvg = ticks.map((tick, index) => {
      const tx = x(tick);
      const anchor = index === 0 ? 'start' : index === ticks.length - 1 ? 'end' : 'middle';
      return `<line class="ai-range-tickline" x1="${tx.toFixed(2)}" x2="${tx.toFixed(2)}" y1="${trackY + trackH}" y2="${trackY + trackH + 5}" /><text class="ai-range-tick" x="${tx.toFixed(2)}" y="${trackY + trackH + 20}" text-anchor="${anchor}">${escapeHtml(faNum(tick))}</text>`;
    }).join('');
    const mx = x(value);
    const labelX = Math.max(pad + 18, Math.min(width - pad - 18, mx));
    const markerSvg = `<line class="ai-range-marker-line" x1="${mx.toFixed(2)}" x2="${mx.toFixed(2)}" y1="${trackY - 9}" y2="${trackY + trackH + 7}" /><circle class="ai-range-marker" cx="${mx.toFixed(2)}" cy="${trackY + trackH / 2}" r="6" /><text class="ai-range-value" x="${labelX.toFixed(2)}" y="${trackY - 13}" text-anchor="middle">${escapeHtml(faNum(value))}</text>`;
    const activeBand = bands.find((band) => value >= band.from && value < band.to) || bands[bands.length - 1];
    const legend = bands.map((band) =>
      `<li><span class="ai-range-dot ai-range-dot--${band.tone}" aria-hidden="true"></span><span>${escapeHtml(band.label)}</span><small dir="ltr">${escapeHtml(band.rangeLabel)}</small></li>`
    ).join('');
    const ariaLabel = L(
      `نمودار بازهٔ FBS: مقدار شما ${faNum(value)} ${fbs.unit} در ${activeBand.label}؛ بازهٔ طبیعی ${faNum(low)} تا ${faNum(high)} ${fbs.unit}.`,
      `FBS range chart: your value ${faNum(value)} ${fbs.unit} is in ${activeBand.label}; normal range ${faNum(low)} to ${faNum(high)} ${fbs.unit}.`
    );
    return `<div class="ai-range-viz" role="img" aria-label="${escapeHtml(ariaLabel)}">
      <div class="ai-range-head"><span>FBS · ${L('بزرگسالان ناشتا', 'Fasting adults')}</span><strong>${escapeHtml(faNum(value))} <span dir="ltr">${escapeHtml(fbs.unit)}</span></strong></div>
      <svg class="ai-range-svg" viewBox="0 0 ${width} ${height}" aria-hidden="true" focusable="false">
        <defs><clipPath id="${clipId}"><rect x="${pad}" y="${trackY}" width="${width - pad * 2}" height="${trackH}" rx="6" /></clipPath></defs>
        <g clip-path="url(#${clipId})">${bandsSvg}</g>
        ${ticksSvg}
        ${markerSvg}
      </svg>
      <ul class="ai-range-legend" aria-hidden="true">${legend}</ul>
    </div>`;
  }

  function aiScrollToBottom(force = false) {
    const transcript = $('#aiTranscript');
    if (!transcript) return;
    if (force || aiPinnedToBottom) transcript.scrollTop = transcript.scrollHeight;
  }

  function buildAiDemos() {
    const en = isEn();
    const pkg = TEST_PACKAGES.find((item) => item.id === 'fatty-liver');
    const pkgTests = pkg ? pkg.tests.map((id) => getTest(id)).filter(Boolean) : [];
    const testsLabel = pkgTests.map((test) => test.abbr).join(L('، ', ', '));
    const extraLabel = (pkg?.extraMarkers || []).map((marker) => marker.code).join(L('، ', ', '));
    const prep = pkg
      ? (en
        ? `${pkg.fasting.hours} fasting; plain water is allowed. Usually avoid fatty food and alcohol for 48 hours beforehand unless your doctor or lab advises otherwise.`
        : `${pkg.fasting.hours} ناشتایی؛ آب ساده مجاز است. معمولاً پرهیز از غذای چرب و الکل ۴۸ ساعت قبل توصیه می‌شود، مگر پزشک یا آزمایشگاه راه دیگری گفته باشد.`)
      : '';
    const liverAnswer = pkg
      ? (en
        ? `Based on the encyclopedia data, tests a doctor usually requests to investigate fatty liver are included in “${pkg.title}”: ${testsLabel}${extraLabel ? `; additional markers: ${extraLabel}` : ''}.\n\nPreparation: ${prep} Usual visit window: ${pkg.bestTime} (depends on the lab).\n\nOnly a doctor can determine the cause and severity; do not start medicines or supplements without medical advice. Discuss lifestyle changes and a treatment plan with your doctor. This is a static educational demo, not a diagnosis.`
        : `بر اساس داده‌های دانشنامه، آزمایش‌هایی که معمولاً پزشک برای بررسی کبد چرب درخواست می‌کند در «${pkg.title}» آمده‌اند: ${testsLabel}${extraLabel ? `؛ موارد تکمیلی: ${extraLabel}` : ''}.\n\nآماده‌سازی: ${prep} زمان معمول مراجعه: ${pkg.bestTime} (بسته به آزمایشگاه).\n\nعلت و شدت را فقط پزشک تعیین می‌کند؛ بدون نظر پزشک دارو یا مکمل شروع نکنید. برای تغییر سبک زندگی و برنامهٔ درمانی با پزشک مشورت کنید. این پاسخ نمایشی و آموزشی است، نه تشخیص پزشکی.`)
      : '';

    const fbs = getTest('fbs');
    const fbsRange = fbs?.ranges?.[0];
    const exampleFbs = 118;
    const borderText = fbsRange && Number.isFinite(fbsRange.borderlineHigh)
      ? (en
        ? `; borderline ${faNum(fbsRange.normalHigh + 1)} to ${faNum(fbsRange.borderlineHigh)} ${fbs.unit}`
        : `؛ بازهٔ مرزی ${faNum(fbsRange.normalHigh + 1)} تا ${faNum(fbsRange.borderlineHigh)} ${fbs.unit}`)
      : '';
    const fbsAnswer = fbs && fbsRange
      ? (en
        ? `FBS stands for “${fbs.nameFa}”. Your ${fbs.primaryParam} is ${faNum(exampleFbs)} ${fbs.unit}.\n\nTypical reference range for fasting adults: ${persianizeText(fbsRange.normalText)}${borderText}.\n\nBased on this range, your value falls in the prediabetes (IFG) range; this is not a definitive diagnosis. ${fbs.interpretation.high[0]}.\n\nFasting for this test is ${fbs.fasting.hours}; discuss repeat testing and HbA1c with your doctor. Reference ranges vary between labs. This is a static educational demo, not a diagnosis.`
        : `FBS یعنی «${fbs.nameFa}». ${fbs.primaryParam} شما ${faNum(exampleFbs)} ${fbs.unit} است.\n\nبازهٔ مرجع معمول بزرگسالان ناشتا: ${persianizeText(fbsRange.normalText)}${borderText}.\n\nبر اساس این بازه، عدد شما در محدودهٔ پیش‌دیابت (IFG) قرار می‌گیرد؛ این تشخیص قطعی نیست. ${fbs.interpretation.high[0]}.\n\nناشتایی این آزمایش ${fbs.fasting.hours} است؛ با پزشک دربارهٔ تکرار آزمایش و HbA1c مشورت کنید. بازه‌های مرجع بین آزمایشگاه‌ها متفاوت‌اند. این پاسخ نمایشی و آموزشی است، نه تشخیص.`)
      : '';
    const fbsViz = aiFbsRangeHtml(fbs, fbsRange, exampleFbs);

    return {
      liver: {
        prompt: L('برای کبد چرب چه آزمایشی بدم و چه کاری کنم؟', 'What tests should I have for fatty liver, and what should I do?'),
        answer: liverAnswer,
        actions: [
          { kind: 'package', id: 'fatty-liver', label: L('مشاهدهٔ پکیج کبد چرب', 'View fatty liver package') },
          { kind: 'link', href: '#test/lft', label: L('برگهٔ آزمایش کبد (LFT)', 'Liver lab report (LFT)'), primary: true, icon: 'book' }
        ]
      },
      fbs: {
        prompt: L('FBS من ۱۱۸ است؛ این عدد چه معنایی دارد؟', 'My FBS is 118; what does this number mean?'),
        answer: fbsAnswer,
        viz: fbsViz,
        actions: [
          { kind: 'link', href: '#test/fbs', label: L('خواندن برگهٔ FBS', 'Read the FBS sheet'), icon: 'book' },
          { kind: 'link', href: '#test/hba1c', label: L('خواندن برگهٔ HbA1c', 'Read the HbA1c sheet'), icon: 'book' }
        ]
      },
      hard: {
        turns: [
          {
            role: 'user',
            speed: 22,
            text: L('نتیجهٔ کراتینین من ۱٫۹ است، فشار خونم بالا است و چند روز است پاهایم ورم کرده. آیا کلیه‌هایم مشکل دارد؟', 'My creatinine is 1.9, my blood pressure is high, and my legs have been swollen for a few days. Is there something wrong with my kidneys?')
          },
          {
            role: 'assistant',
            speed: 14,
            text: L('کراتینین ۱٫۹ بالاتر از بازهٔ معمول بزرگسالان است و ورم پا همراه با فشار خون بالا باید بررسی شود. این یک نمایش آموزشی است و من نمی‌توانم علت را تشخیص بدهم؛ ممکن است چند علت داشته باشد و به معاینه و آزمایش نیاز دارد.', 'A creatinine of 1.9 is above the usual adult reference range, and leg swelling with high blood pressure needs medical assessment. This is an educational demo and I cannot diagnose the cause; there may be several causes and an examination and tests are needed.')
          },
          {
            role: 'user',
            speed: 22,
            text: L('یعنی نارسایی کلیه دارم؟ باید چه کار کنم؟', 'Does that mean I have kidney failure? What should I do?')
          },
          {
            role: 'assistant',
            speed: 14,
            text: L('این موضوع پیچیده است و نمی‌توانم در این نمایش به‌تنهایی دربارهٔ آن تصمیم بگیرم. علائم شما (کراتینین بالا، فشار خون بالا و ورم پا) باید توسط پزشک ارزیابی شود. لطفاً با پشتیبانی و کارشناسان ما تماس بگیرید تا راهنمایی دقیق‌تری دریافت کنید.', 'This is a complex issue and I cannot safely resolve it in this demo. Your symptoms (high creatinine, high blood pressure and leg swelling) need to be assessed by a doctor. Please contact our support team and experts for further guidance.')
          }
        ],
        support: true,
        actions: [
          { kind: 'link', href: '#test/creat', label: L('خواندن برگهٔ کراتینین', 'Read the creatinine sheet'), icon: 'book' }
        ]
      }
    };
  }

  function clearAiTimers() {
    aiToken += 1;
    aiTimers.forEach((id) => window.clearTimeout(id));
    aiTimers = [];
  }

  function aiLater(fn, ms) {
    const token = aiToken;
    aiTimers.push(window.setTimeout(() => {
      if (token === aiToken) fn();
    }, ms));
  }

  function aiTypeText(element, text, speed, onDone) {
    if (prefersReducedMotion()) {
      element.textContent = text;
      onDone();
      return;
    }
    const token = aiToken;
    let index = 0;
    const step = () => {
      if (token !== aiToken) return;
      index = Math.min(text.length, index + (text.length > 180 ? 4 : 3));
      element.textContent = text.slice(0, index);
      if (index < text.length) aiLater(step, speed);
      else onDone();
    };
    step();
  }

  function updateAiLive(message) {
    const live = $('#aiLive');
    if (!live) return;
    live.textContent = '';
    aiLater(() => { live.textContent = message; }, 40);
  }

  function aiActionsHtml(key) {
    const demo = aiData[key];
    const other = key === 'liver' ? 'fbs' : 'liver';
    const actionButtons = demo.actions.map((action) => {
      const actionClass = `ai-action${action.primary ? ' ai-action--primary' : ''}`;
      const actionIcon = action.icon ? `<svg class="icon" aria-hidden="true"><use href="#icon-${escapeHtml(action.icon)}"></use></svg>` : '';
      if (action.kind === 'package') {
        return `<button type="button" class="${actionClass}" data-open-package="${escapeHtml(action.id)}">${actionIcon}${escapeHtml(action.label)}</button>`;
      }
      return `<a class="${actionClass}" href="${escapeHtml(action.href)}">${actionIcon}${escapeHtml(action.label)}</a>`;
    });
    actionButtons.push(`<button type="button" class="ai-action" data-ai-demo="${other}">${key === 'liver' ? L('نمونهٔ بعدی: معنی عدد FBS', 'Next sample: what does FBS mean?') : L('نمونهٔ دیگر: کبد چرب', 'Another sample: fatty liver')}</button>`);
    return `<div class="ai-answer-actions">${actionButtons.join('')}</div>`;
  }

  function runAiDemo(key) {
    const transcript = $('#aiTranscript');
    if (!transcript || !aiData) return;
    clearAiTimers();
    aiDemoKey = key;
    aiPinnedToBottom = true;
    $$('.ai-sample').forEach((button) => {
      button.setAttribute('aria-pressed', String(button.dataset.aiDemo === key));
    });
    transcript.innerHTML = '';
    updateAiLive(L('در حال آماده‌سازی نمایش…', 'Preparing demo…'));
    const demo = aiData[key];
    const turns = demo && (demo.turns || (demo.answer
      ? [{ role: 'user', text: demo.prompt, speed: 22 }, { role: 'assistant', text: demo.answer, speed: 14 }]
      : null));
    if (!turns) {
      transcript.innerHTML = `<p class="ai-msg-text">${L('داده‌ای برای این نمایش پیدا نشد.', 'No data found for this demo.')}</p>`;
      return;
    }
    const reduced = prefersReducedMotion();
    let turnIndex = 0;

    const runTurn = () => {
      if (turnIndex >= turns.length) return;
      const turn = turns[turnIndex++];
      if (turn.role === 'user') {
        const userMessage = document.createElement('div');
        userMessage.className = 'ai-msg ai-msg--user';
        userMessage.innerHTML = '<span class="ai-avatar" aria-hidden="true"><svg class="icon"><use href="#icon-user"></use></svg></span><div class="ai-bubble"><p class="ai-msg-text"></p></div>';
        transcript.appendChild(userMessage);
        const userText = $('.ai-msg-text', userMessage);
        const afterUser = () => {
          aiScrollToBottom();
          if (turnIndex < turns.length) aiLater(runTurn, reduced ? 0 : 240);
        };
        if (reduced) {
          userText.textContent = turn.text;
          afterUser();
        } else {
          aiLater(() => aiTypeText(userText, turn.text, turn.speed || 22, afterUser), 120);
        }
        return;
      }

      const thinking = document.createElement('div');
      thinking.className = 'ai-msg ai-msg--assistant';
      thinking.innerHTML = '<span class="ai-avatar ai-avatar--bot" aria-hidden="true"><svg class="icon"><use href="#icon-sparkles"></use></svg></span><div class="ai-typing" aria-hidden="true"><span></span><span></span><span></span></div>';
      transcript.appendChild(thinking);
      aiScrollToBottom();
      updateAiLive(L('دستیار نمایشی در حال نوشتن پاسخ است.', 'The demo assistant is writing a response.'));
      const reveal = () => {
        thinking.remove();
        const assistant = document.createElement('div');
        assistant.className = 'ai-msg ai-msg--assistant';
        assistant.innerHTML = '<span class="ai-avatar ai-avatar--bot" aria-hidden="true"><svg class="icon"><use href="#icon-sparkles"></use></svg></span><div class="ai-bubble"><p class="ai-msg-text"></p><div class="ai-answer-extra"></div></div>';
        transcript.appendChild(assistant);
        const answerText = $('.ai-msg-text', assistant);
        const extra = $('.ai-answer-extra', assistant);
        const afterAnswer = () => {
          const isLast = turnIndex >= turns.length;
          if (isLast) {
            extra.innerHTML = `${demo.viz || ''}${demo.support ? aiSupportCardHtml() : ''}${aiActionsHtml(key)}`;
          }
          aiScrollToBottom();
          if (isLast) updateAiLive(L('پاسخ نمایشی آماده شد.', 'Demo response ready.'));
          if (turnIndex < turns.length) aiLater(runTurn, reduced ? 0 : 360);
        };
        if (reduced) {
          answerText.textContent = turn.text;
          afterAnswer();
        } else {
          aiTypeText(answerText, turn.text, turn.speed || 14, afterAnswer);
        }
      };
      if (reduced) reveal();
      else aiLater(reveal, 820);
    };

    runTurn();
  }

  function openAiWidget() {
    const widget = $('#aiWidget');
    const launcher = $('#aiLauncher');
    if (!widget || !launcher) return;
    try {
      if (typeof widget.showPopover === 'function') {
        if (!widget.matches(':popover-open')) widget.showPopover();
      } else {
        widget.classList.add('is-fallback-open');
      }
    } catch (_) {
      widget.classList.add('is-fallback-open');
    }
    aiOpen = true;
    launcher.setAttribute('aria-expanded', 'true');
    widget.setAttribute('aria-modal', 'false');
    runAiDemo(aiDemoKey);
    const close = $('#aiCloseBtn');
    if (close) window.setTimeout(() => close.focus({ preventScroll: true }), 40);
  }

  function closeAiWidget() {
    const widget = $('#aiWidget');
    const launcher = $('#aiLauncher');
    if (!widget || !launcher) return;
    clearAiTimers();
    try {
      if (typeof widget.hidePopover === 'function' && widget.matches(':popover-open')) widget.hidePopover();
    } catch (_) { /* popover may already be closed */ }
    widget.classList.remove('is-fallback-open');
    aiOpen = false;
    launcher.setAttribute('aria-expanded', 'false');
    if (widget.contains(document.activeElement)) launcher.focus({ preventScroll: true });
  }

  function initAi() {
    const widget = $('#aiWidget');
    const launcher = $('#aiLauncher');
    if (!widget || !launcher) return;
    aiData = buildAiDemos();
    launcher.setAttribute('aria-expanded', 'false');
    const transcriptEl = $('#aiTranscript');
    if (transcriptEl) {
      transcriptEl.addEventListener('scroll', () => {
        aiPinnedToBottom = transcriptEl.scrollHeight - transcriptEl.scrollTop - transcriptEl.clientHeight < 40;
      }, { passive: true });
    }

    launcher.addEventListener('click', () => {
      if (aiOpen) closeAiWidget();
      else openAiWidget();
    });
    const closeBtn = $('#aiCloseBtn');
    if (closeBtn) closeBtn.addEventListener('click', closeAiWidget);
    const replayBtn = $('#aiReplayBtn');
    if (replayBtn) replayBtn.addEventListener('click', () => runAiDemo(aiDemoKey));

    widget.addEventListener('click', (event) => {
      const demoBtn = event.target.closest('[data-ai-demo]');
      if (demoBtn) {
        runAiDemo(demoBtn.dataset.aiDemo);
        return;
      }
      if (event.target.closest('[data-open-package]')) {
        closeAiWidget();
        return;
      }
      if (event.target.closest('a[href^="#"]')) closeAiWidget();
    });

    widget.addEventListener('keydown', (event) => {
      if (event.key === 'Escape') {
        event.preventDefault();
        closeAiWidget();
      }
    });

    document.addEventListener('pointerdown', (event) => {
      if (!aiOpen) return;
      if (widget.contains(event.target) || launcher.contains(event.target)) return;
      closeAiWidget();
    });
    window.addEventListener('hashchange', closeAiWidget);
  }

  /* ======================================================================
     Clinical calculators
     ====================================================================== */
  const CALC_ORDER = ['fib4', 'framingham', 'bmi', 'egfr'];

  const CALC_META = {
    fib4: {
      label: 'FIB-4',
      small: 'Liver',
      icon: 'icon-flask-conical',
      question: L('کبد چرب را چقدر باید جدی گرفت؟', 'How serious is liver fibrosis risk?'),
      aboutPublic: L('FIB-4 یک شاخص غربالگری است که از سن، AST، ALT و تعداد پلاکت ساخته می‌شود تا احتمال فیبروز پیشرفتهٔ کبدی (سفت و زخم‌شدن پیشرفتهٔ کبد) را تخمین بزند. پزشک از آن معمولاً برای تصمیم‌گیری دربارهٔ اینکه فرد به ارزیابی تخصصی بیشتری نیاز دارد یا نه کمک می‌گیرد. این عدد تشخیص قطعی فیبروز یا سیروز نیست و جای سونوگرافی، الاستوگرافی یا معاینهٔ پزشک را نمی‌گیرد.', 'FIB-4 is a screening index built from age, AST, ALT and platelet count to estimate the likelihood of advanced liver fibrosis (scarring and stiffening of the liver). Doctors usually use it to help decide whether someone needs further specialist assessment. It is not a definitive diagnosis of fibrosis or cirrhosis and does not replace ultrasound, elastography or a medical examination.'),
      aboutPro: L('FIB-4 = (سن × AST) ÷ (پلاکت × √ALT)؛ یک شاخص غربالگری غیرتهاجمی برای فیبروز پیشرفته در بزرگسالان با MASLD یا هپاتیت مزمن B/C است. آستانه‌های رایج: <۱٫۳۰ برای رد کردن و >۲٫۶۷ برای مطرح کردن فیبروز پیشرفته؛ در سن ≥۶۵ سال آستانهٔ پایین ۲٫۰ به کار می‌رود. مقادیر نامشخص معمولاً به ارزیابی مرحلهٔ دوم (مانند الاستوگرافی) ارجاع داده می‌شوند. در هپاتیت حاد، سیروز شناخته‌شده، ترومبوسیتوپنی غیرکبدی و نوسان AST/ALT تفسیر محدود دارد و در سن <۳۵ سال اعتبار آن کمتر است.', 'FIB-4 = (age × AST) ÷ (platelets × √ALT); a non-invasive screening index for advanced fibrosis in adults with MASLD or chronic hepatitis B/C. Common thresholds: <1.30 to rule out and >2.67 to suggest advanced fibrosis; in adults aged ≥65 the lower cutoff is 2.0. Indeterminate values are usually referred for second-line assessment such as elastography. Interpretation is limited in acute hepatitis, known cirrhosis, non-hepatic thrombocytopenia and fluctuating AST/ALT; validity is weaker under age 35.'),
      helps: L('کمک می‌کند بفهمید نتیجه در کدام طیف است و آیا ارزیابی تخصصی بیشتری لازم است؛ تصمیم نهایی با پزشک است.', 'Helps you see which band the result falls in and whether further specialist assessment is needed; the final decision belongs to your doctor.'),
      limitPublic: L('FIB-4 در هپاتیت حاد، سیروز شناخته‌شده یا کاهش پلاکت با علت غیرکبدی تفسیر نمی‌شود؛ در سن زیر ۳۵ سال اعتبار محدودی دارد.', 'FIB-4 is not interpreted in acute hepatitis, known cirrhosis or low platelets from a non-liver cause; it has limited validity under age 35.'),
      title: L('<span lang="en">FIB-4</span> — شاخص فیبروز کبدی', '<span lang="en">FIB-4</span> — liver fibrosis index'),
      help: L('برای بزرگسالان مبتلا به کبد چرب متابولیک یا هپاتیت مزمن؛ از سن، AST، ALT و پلاکت محاسبه می‌شود.', 'For adults with metabolic fatty liver or chronic hepatitis; calculated from age, AST, ALT and platelets.'),
      empty: L('سن، AST، ALT و تعداد پلاکت را وارد کنید تا FIB-4 محاسبه شود.', 'Enter age, AST, ALT and platelet count to calculate FIB-4.'),
      notes: L('<strong>منبع و محدودیت:</strong> Sterling et al., Hepatology 2006؛ McPherson et al., J Hepatol 2017 (آستانهٔ ۲٫۰ برای سن ≥۶۵). FIB-4 ابزار غربالگری است، نه تشخیص فیبروز یا سیروز؛ در هپاتیت حاد، سیروز شناخته‌شده یا علل غیرکبدی ترومبوسیتوپنی تفسیر نمی‌شود.', '<strong>Source and limits:</strong> Sterling et al., Hepatology 2006; McPherson et al., J Hepatol 2017 (threshold 2.0 for age ≥65). FIB-4 is a screening triage tool, not a diagnosis of fibrosis or cirrhosis; it is not interpreted in acute hepatitis, known cirrhosis or non-hepatic thrombocytopenia.')
    },
    framingham: {
      label: 'Framingham',
      small: 'CVD 10y',
      icon: 'icon-heart-pulse',
      question: L('خطر ۱۰ سالهٔ قلب و عروق شما چقدر است؟', 'What is your 10-year cardiovascular risk?'),
      aboutPublic: L('این معادله با استفاده از سن، جنس، کلسترول تام، HDL، فشار خون سیستولیک، مصرف داروی فشار خون، سیگار و دیابت، احتمال بروز بیماری قلبی‌عروقی (مانند سکته، بیماری عروق کرونر یا نارسایی قلب) را در ۱۰ سال آینده تخمین می‌زند. پزشک از آن برای گفت‌وگو دربارهٔ کنترل فشار خون، چربی، سیگار و دیابت و انتخاب راهبرد پیشگیری استفاده می‌کند. خروجی یک احتمال جمعیتی است: میانگین خطر در گروهی از افراد با شرایط مشابه، نه پیش‌بینی قطعی برای شما.', 'This equation uses age, sex, total cholesterol, HDL, systolic blood pressure, blood-pressure medication, smoking and diabetes to estimate the likelihood of cardiovascular disease (such as stroke, coronary artery disease or heart failure) over the next 10 years. Doctors use it to discuss blood pressure, cholesterol, smoking and diabetes control and to plan prevention. The output is a population probability: the average risk among people with similar values, not a definite prediction for you.'),
      aboutPro: L('مدل عمومی CVD بزرگسالان D’Agostino 2008 (مطالعهٔ Framingham): Risk = 1 − S0^exp(S − mean)، که در آن S = Σβ·ln(x) + β_smoker·smoking + β_diabetes·diabetes است؛ ضرایب برای زن و مرد جداگانه‌اند و SBP بر اساس مصرف داروی فشار خون دو ضریب متفاوت دارد. خروجی احتمال بروز CVD ۱۰ ساله (مرگ کرونری، MI، سکته، نارسایی قلب و بیماری عروق محیطی) است. مدل برای سن ۳۰–۷۴ سال و بدون سابقهٔ CVD ساخته شده و در جمعیت ایران اعتبارسنجی نشده است.', 'D’Agostino 2008 adult general CVD model (Framingham): Risk = 1 − S0^exp(S − mean), where S = Σβ·ln(x) + β_smoker·smoking + β_diabetes·diabetes; coefficients are sex-specific and SBP has separate coefficients for treated and untreated blood pressure. The outcome is 10-year CVD risk (coronary death, MI, stroke, heart failure and peripheral arterial disease). The model was developed for ages 30–74 without prior CVD and has not been validated in the Iranian population.'),
      helps: L('برای گفت‌وگو دربارهٔ کنترل فشار خون، چربی، سیگار و دیابت و انتخاب راهبرد پیشگیری کمک می‌کند؛ خروجی «احتمال» است، نه پیش‌بینی قطعی.', 'Helps guide conversations about blood pressure, cholesterol, smoking and diabetes control and prevention planning; the output is a probability, not a definite prediction.'),
      limitPublic: L('این مدل برای بزرگسالان ۳۰ تا ۷۴ سال بدون سابقهٔ بیماری قلبی‌عروقی است و در جمعیت ایران اعتبارسنجی نشده است؛ برای افراد با سابقهٔ CVD، بیماری کلیوی، LDL یا Lp(a) بالا یا عوامل خطر نادر جایگزین ارزیابی اختصاصی نیست.', 'This model is for adults aged 30–74 without prior cardiovascular disease and has not been validated in the Iranian population; for people with prior CVD, kidney disease, high LDL or Lp(a), or rare risk factors, it does not replace individual assessment.'),
      title: L('Framingham — خطر ۱۰ سالهٔ بیماری قلبی‌عروقی', 'Framingham — 10-year cardiovascular disease risk'),
      help: L('معادلهٔ عمومی D’Agostino 2008 برای بزرگسالان ۳۰ تا ۷۴ سال بدون سابقهٔ بیماری قلبی‌عروقی.', 'The D’Agostino 2008 general equation for adults aged 30–74 without prior cardiovascular disease.'),
      empty: L('سن، جنس، کلسترول تام، HDL، فشار خون سیستولیک و عوامل خطر را وارد کنید.', 'Enter age, sex, total cholesterol, HDL, systolic blood pressure and risk factors.'),
      notes: L('<strong>منبع و محدودیت:</strong> D’Agostino RB Sr et al., Circulation 2008;117:743–753 (مدل آزمایشگاهی عمومی CVD). این تخمین جمعیتی است، در جمعیت ایران اعتبارسنجی نشده و خارج از سن ۳۰ تا ۷۴ سال یا در افراد با سابقهٔ CVD اعتبارسنجی نشده است؛ برای بیماری کلیوی یا عوامل خطر نادر جایگزین ارزیابی اختصاصی نیست.', '<strong>Source and limits:</strong> D’Agostino RB Sr et al., Circulation 2008;117:743–753 (laboratory-based general CVD model). This is a population estimate, not validated in Iran or outside ages 30–74, and not for people with prior CVD; it does not replace individual assessment for kidney disease or rare risk factors.')
    },
    bmi: {
      label: 'BMI',
      small: 'Body mass',
      icon: 'icon-user',
      question: L('وزن شما نسبت به قد در چه محدوده‌ای است؟', 'Where does your weight fall for your height?'),
      aboutPublic: L('BMI از وزن و قد شما محاسبه می‌شود و نشان می‌دهد وزن شما نسبت به قد در چه محدوده‌ای قرار دارد. این شاخص یک غربالگری ساده است؛ تودهٔ عضلانی، توزیع چربی، آمادگی جسمانی و تفاوت‌های قومی را نشان نمی‌دهد. وزن در محدودهٔ «طبیعی» به‌معنی سلامت کامل متابولیک نیست و اضافه‌وزن یا چاقی هم به‌تنهایی بیماری محسوب نمی‌شود.', 'BMI is calculated from your weight and height and shows where your weight falls for your height. It is a simple screening measure; it does not reflect muscle mass, fat distribution, physical fitness or ethnic differences. A “normal” weight range does not mean complete metabolic health, and overweight or obesity alone is not a disease.'),
      aboutPro: L('BMI = وزن (kg) ÷ قد (m)²؛ طبقه‌بندی WHO: <۱۸٫۵ کمبود وزن، ۱۸٫۵–۲۴٫۹ طبیعی، ۲۵–۲۹٫۹ اضافه‌وزن، ≥۳۰ چاقی. آستانه‌های Asian-Pacific (۲۳ و ۲۷٫۵) در برخی جمعیت‌ها به‌عنوان نقاط اقدام بهداشتی استفاده می‌شوند. BMI توزیع چربی، تودهٔ عضلانی، سن و قومیت را در نظر نمی‌گیرد و برای کودکان، بارداری و ورزشکاران حرفه‌ای مناسب نیست.', 'BMI = weight (kg) ÷ height (m)²; WHO classification: <18.5 underweight, 18.5–24.9 normal, 25–29.9 overweight, ≥30 obesity. Asian-Pacific action points (23 and 27.5) are used in some populations for public-health action. BMI does not account for fat distribution, muscle mass, age or ethnicity and is not suitable for children, pregnancy or professional athletes.'),
      helps: L('برای شروع گفت‌وگو دربارهٔ تغذیه، فعالیت بدنی و خطرهای متابولیک کمک می‌کند؛ غربالگری است، نه تشخیص.', 'Helps start a conversation about nutrition, physical activity and metabolic risks; it is a screening measure, not a diagnosis.'),
      limitPublic: L('BMI فقط وزن و قد را می‌سنجد؛ توزیع چربی، تودهٔ عضلانی و آمادگی جسمانی را نشان نمی‌دهد و برای کودکان، بارداری یا ورزشکاران حرفه‌ای مناسب نیست.', 'BMI uses only weight and height; it does not show fat distribution, muscle mass or physical fitness and is not suitable for children, pregnancy or professional athletes.'),
      title: L('شاخص تودهٔ بدنی (BMI)', 'Body mass index (BMI)'),
      help: L('برای بزرگسالان ۱۸ سال یا بیشتر؛ وزن بر حسب کیلوگرم و قد بر حسب سانتی‌متر.', 'For adults aged 18 and older; enter weight in kilograms and height in centimetres.'),
      empty: L('وزن و قد را وارد کنید تا BMI و دستهٔ وزنی محاسبه شود.', 'Enter weight and height to calculate BMI and weight category.'),
      notes: L('<strong>منبع و محدودیت:</strong> طبقه‌بندی سازمان جهانی بهداشت (WHO). BMI توزیع چربی و تودهٔ عضلانی را نشان نمی‌دهد و برای کودکان، بارداری یا ورزشکاران حرفه‌ای مناسب نیست؛ برخی جمعیت‌های آسیایی از آستانه‌های پایین‌تر (۲۳ و ۲۷٫۵) استفاده می‌کنند.', '<strong>Source and limits:</strong> World Health Organization (WHO) classification. BMI does not show fat distribution or muscle mass and is not suitable for children, pregnancy or professional athletes; some Asian populations use lower thresholds (23 and 27.5).')
    },
    egfr: {
      label: 'eGFR',
      small: 'CKD-EPI 2021',
      icon: 'icon-droplet',
      question: L('کلیه‌ها چقدر خوب کار می‌کنند؟', 'How well are your kidneys working?'),
      aboutPublic: L('eGFR برآوردی است از اینکه کلیه‌ها هر دقیقه چقدر خون را تصفیه می‌کنند. این عدد از کراتینین خون، سن و جنس محاسبه می‌شود. عدد بالاتر معمولاً عملکرد بهتر را نشان می‌دهد؛ اما یک عدد طبیعی به‌تنهایی بیماری کلیوی را رد نمی‌کند و کاهش آن هم باید در طول زمان و همراه با شواهد آسیب کلیوی بررسی شود.', 'eGFR estimates how much blood the kidneys filter each minute. It is calculated from blood creatinine, age and sex. Higher numbers generally mean better function; however, a normal value alone does not rule out kidney disease, and a decrease should be assessed over time and alongside evidence of kidney damage.'),
      aboutPro: L('eGFR با معادلهٔ بدون نژاد CKD-EPI 2021 از کراتینین سرم محاسبه می‌شود: 142 × min(Scr/κ,1)^α × max(Scr/κ,1)^−1.200 × 0.9938^age × (1.012 برای زن)؛ κ و α بر اساس جنس تعیین می‌شوند. مراحل KDIGO بر پایهٔ عدد محاسبه‌شده است، اما CKD به ≥۳ ماه اختلال و ارزیابی آلبومین ادرار نیاز دارد. در بیماری حاد کلیه، کراتینین ناپایدار، بارداری، دیالیز یا تودهٔ عضلانی/رژیم غذایی بسیار غیرمعمول تفسیر نمی‌شود و برای تنظیم دوز دارو به‌تنهایی کافی نیست.', 'eGFR is calculated with the race-free CKD-EPI 2021 equation from serum creatinine: 142 × min(Scr/κ,1)^α × max(Scr/κ,1)^−1.200 × 0.9938^age × (1.012 if female); κ and α depend on sex. KDIGO stages follow the calculated number, but CKD requires ≥3 months of impairment plus albuminuria assessment. It is not interpreted in acute kidney injury, unstable creatinine, pregnancy, dialysis or extreme muscle mass/diet, and is not sufficient alone for drug-dose adjustment.'),
      helps: L('برای پیگیری روند عملکرد کلیه و تصمیم دربارهٔ بررسی‌های بعدی کمک می‌کند؛ برآورد است و برای تنظیم دوز دارو به‌تنهایی کافی نیست.', 'Helps track kidney function and decide on further assessment; it is an estimate and not sufficient alone for drug-dose adjustment.'),
      limitPublic: L('یک eGFR به‌تنهایی بیماری کلیوی را تشخیص نمی‌دهد؛ بیماری کلیوی مزمن به حداقل ۳ ماه پیگیری و بررسی آلبومین ادرار نیاز دارد. در بیماری حاد کلیه، بارداری یا شرایط غیرمعمول تفسیر متفاوت است.', 'A single eGFR does not diagnose kidney disease; chronic kidney disease requires at least 3 months of follow-up and urine albumin assessment. Interpretation differs in acute kidney injury, pregnancy or unusual conditions.'),
      title: L('eGFR — برآورد عملکرد کلیه (<span lang="en">CKD-EPI 2021</span>)', 'eGFR — estimated kidney function (<span lang="en">CKD-EPI 2021</span>)'),
      help: L('معادلهٔ بدون نژاد CKD-EPI 2021 برای بزرگسالان ۱۸ تا ۱۱۰ سال؛ کراتینین سرم و جنس لازم است.', 'The race-free CKD-EPI 2021 equation for adults aged 18–110; serum creatinine and sex are required.'),
      empty: L('سن، جنس و کراتینین سرم را وارد کنید تا eGFR برآورد شود.', 'Enter age, sex and serum creatinine to estimate eGFR.'),
      notes: L('<strong>منبع و محدودیت:</strong> Inker LA et al., NEJM 2021 (CKD-EPI 2021 creatinine). eGFR یک برآورد است؛ تشخیص بیماری کلیوی مزمن به حداقل ۳ ماه پیگیری و ارزیابی آلبومین ادرار نیاز دارد. G1/G2 تنها با شواهد آسیب کلیوی (مثل آلبومینوری) CKD محسوب می‌شوند. در بیماری حاد کلیه، کراتینین ناپایدار، بارداری، دیالیز یا تودهٔ عضلانی/رژیم غذایی بسیار غیرمعمول تفسیر نمی‌شود.', '<strong>Source and limits:</strong> Inker LA et al., NEJM 2021 (CKD-EPI 2021 creatinine). eGFR is an estimate; CKD requires at least 3 months of follow-up and albuminuria assessment. G1/G2 count as CKD only with other markers of kidney damage. It is not interpreted in acute kidney injury, unstable creatinine, pregnancy, dialysis or extreme muscle mass/diet.')
    }
  };

  let activeCalc = 'fib4';
  let calcScaleSeq = 0;

  // Result-specific educational lab topics. These are only links to existing
  // dataset tests/packages; they are not test orders or diagnostic advice.
  const CALC_RELATED = {
    fib4: {
      low: { tests: ['lft', 'cbc'], packageId: 'fatty-liver' },
      mid: { tests: ['lft', 'cbc', 'lipid', 'hba1c'], packageId: 'fatty-liver' },
      high: { tests: ['lft', 'cbc', 'lipid', 'hba1c'], packageId: 'fatty-liver' }
    },
    framingham: {
      low: { tests: ['lipid', 'fbs'] },
      mid: { tests: ['lipid', 'fbs', 'hba1c', 'creat'] },
      high: { tests: ['lipid', 'fbs', 'hba1c', 'creat'] }
    },
    bmi: {
      under: {
        tests: ['cbc', 'tsh', 'vitd'], packageId: 'routine-checkup',
        note: L('وزن پایین می‌تواند دلایل مختلفی داشته باشد؛ این آزمایش‌ها فقط موضوع‌های ممکن برای گفت‌وگو با پزشک‌اند.', 'Low weight can have different causes; these tests are only possible topics to discuss with your doctor.')
      },
      normal: { tests: ['fbs', 'lipid'] },
      over: { tests: ['fbs', 'lipid'] },
      obese: { tests: ['fbs', 'hba1c', 'lipid', 'lft'], packageId: 'fatty-liver' }
    },
    egfr: {
      g1: {
        tests: ['creat', 'ua'], packageId: 'kidney-bp',
        note: L('eGFR طبیعی به‌تنهایی آسیب کلیوی را رد نمی‌کند؛ آلبومین ادرار برای بررسی آسیب کلیوی استفاده می‌شود. دربارهٔ آن با پزشک صحبت کنید.', 'A normal eGFR does not rule out kidney damage; urine albumin testing is used to look for it. Ask your doctor.')
      },
      g2: {
        tests: ['creat', 'ua'], packageId: 'kidney-bp',
        note: L('eGFR طبیعی به‌تنهایی آسیب کلیوی را رد نمی‌کند؛ آلبومین ادرار برای بررسی آسیب کلیوی استفاده می‌شود. دربارهٔ آن با پزشک صحبت کنید.', 'A normal eGFR does not rule out kidney damage; urine albumin testing is used to look for it. Ask your doctor.')
      },
      g3a: { tests: ['creat', 'ua', 'fbs', 'lipid'], packageId: 'kidney-bp' },
      g3b: { tests: ['creat', 'ua', 'fbs', 'lipid'], packageId: 'kidney-bp' },
      g4: {
        tests: ['creat', 'ua', 'fbs', 'lipid'], packageId: 'kidney-bp',
        note: L('در این محدوده، گفت‌وگو با پزشک دربارهٔ نتیجه ارزشمند است و بهتر است زودتر انجام شود.', 'In this range, discussing the result with your clinician soon is worthwhile.')
      },
      g5: {
        tests: ['creat', 'ua', 'fbs', 'lipid'], packageId: 'kidney-bp',
        note: L('در این محدوده، گفت‌وگو با پزشک دربارهٔ نتیجه ارزشمند است و بهتر است زودتر انجام شود.', 'In this range, discussing the result with your clinician soon is worthwhile.')
      }
    }
  };

  function renderCalcRelated(toolId, bandKey) {
    const cfg = CALC_RELATED[toolId]?.[bandKey];
    if (!cfg) return '';
    const tests = (cfg.tests || []).map((id) => getTest(id)).filter(Boolean);
    if (!tests.length) return '';
    const chips = tests.map((test) => `<a class="calc-related-test" href="#test/${escapeHtml(test.id)}">
      <span class="calc-related-test-icon" aria-hidden="true"><svg class="icon"><use href="#icon-tube"></use></svg></span>
      <span class="calc-related-test-copy"><strong dir="ltr">${escapeHtml(test.abbr)}</strong><small>${escapeHtml(test.nameFa)}</small></span>
    </a>`).join('');
    const pkg = cfg.packageId ? TEST_PACKAGES.find((item) => item.id === cfg.packageId) : null;
    const pkgButton = pkg
      ? `<button type="button" class="calc-related-pkg" data-open-package="${escapeHtml(pkg.id)}"><svg class="icon" aria-hidden="true"><use href="#icon-package"></use></svg><span>${L('پکیج مرتبط برای گفت‌وگو', 'Related package for discussion')}: ${escapeHtml(pkg.title)}</span></button>`
      : '';
    const note = cfg.note || '';
    return `<section class="calc-related" aria-labelledby="calcRelatedTitle">
      <div class="calc-related-head">
        <span class="calc-insight-kicker">${L('آزمایش‌های مرتبط با این نتیجه', 'LAB TOPICS RELATED TO THIS RESULT')}</span>
        <h3 id="calcRelatedTitle">${L('برای گفت‌وگوی آگاهانه‌تر با پزشک', 'For a more informed conversation with your doctor')}</h3>
      </div>
      <div class="calc-related-chips">${chips}</div>
      ${pkgButton}
      ${note ? `<p class="calc-related-note calc-related-note--specific">${note}</p>` : ''}
      <p class="calc-related-note">${L('این‌ها موضوع‌های آزمایشگاهی هستند که ممکن است پزشک در این وضعیت دربارهٔ آن‌ها گفت‌وگو کند؛ دستور آزمایش یا تشخیص نیستند. پزشک شما دربارهٔ لزوم و انتخاب هر آزمایش تصمیم می‌گیرد.', 'These are lab topics your doctor may discuss in this situation; they are not test orders or a diagnosis. Your doctor decides whether any test is appropriate.')}</p>
    </section>`;
  }

  function renderRiskPeople(percent, tone) {
    const clamped = Math.max(0, Math.min(100, Number(percent) || 0));
    const filled = clamped > 0 ? Math.max(1, Math.min(100, Math.round(clamped))) : 0;
    const display = clamped > 0 && clamped < 0.5
      ? L('کمتر از ۱ نفر', 'fewer than 1 person')
      : filled === 1
        ? L('۱ نفر', '1 person')
        : `${faNum(filled)} ${L('نفر', 'people')}`;
    const cells = Array.from({ length: 100 }, (_, index) =>
      `<span class="calc-person${index < filled ? ` is-on calc-person--${tone}` : ''}"></span>`
    ).join('');
    const riskText = `${fa(clamped.toFixed(1))}${L('٪', '%')}`;
    const aria = L(
      `برآورد خطر ۱۰ ساله: ${riskText}. از هر ۱۰۰ نفر با شرایط مشابه، ${display} ممکن است در ۱۰ سال آینده دچار بیماری قلبی‌عروقی شوند. این یک برآورد جمعیتی است، نه پیش‌بینی شخصی.`,
      `Estimated 10-year risk: ${riskText}. Of 100 people with similar values, ${display} may have a cardiovascular event within 10 years. This is a population estimate, not a personal prediction.`
    );
    const sentence = clamped > 0 && clamped < 0.5
      ? L(`کمتر از ۱ نفر از هر ۱۰۰ نفر با شرایط مشابه ممکن است در ۱۰ سال آینده دچار بیماری قلبی‌عروقی شوند.`, `Fewer than 1 person in 100 with similar values may have a cardiovascular event within 10 years.`)
      : L(`حدود ${display} از هر ۱۰۰ نفر با شرایط مشابه ممکن است در ۱۰ سال آینده دچار بیماری قلبی‌عروقی شوند.`, `About ${display} out of 100 with similar values may have a cardiovascular event within 10 years.`);
    return `<div class="calc-people">
      <div class="calc-people-copy">
        <span class="calc-insight-kicker">${L('این احتمال در یک نگاه', 'THE PROBABILITY AT A GLANCE')}</span>
        <strong class="calc-people-title">${L('از هر ۱۰۰ نفر', 'Out of 100 people')}</strong>
        <p>${sentence}</p>
        <small>${L('هر نقطه یک نفر است؛ برآورد جمعیتی، نه پیش‌بینی شخصی.', 'Each dot is one person; a population estimate, not a personal prediction.')}</small>
      </div>
      <div class="calc-people-grid" role="img" aria-label="${escapeHtml(aria)}">${cells}</div>
    </div>`;
  }

  function proSection(title, body) {
    return `<section class="calc-pro-section"><h4>${title}</h4>${body}</section>`;
  }

  function calcFmt(value) {
    return isEn() ? String(value) : faDecimal(String(value));
  }

  function calcBaseScale(id) {
    const f = calcFmt;
    if (id === 'fib4') {
      return {
        min: 0,
        max: 5,
        ticks: [0, 1.3, 2.67, 5],
        tickLabels: [0, 1.3, 2.67, `${f(5)}+`],
        bands: [
          { from: 0, to: 1.3, label: L('کم‌خطر', 'Low risk'), tone: 'normal', rangeLabel: `< ${f(1.3)}` },
          { from: 1.3, to: 2.67, label: L('نامشخص', 'Indeterminate'), tone: 'warn', rangeLabel: `${f(1.3)}–${f(2.67)}` },
          { from: 2.67, to: 5, label: L('پرخطر', 'High risk'), tone: 'danger', rangeLabel: `> ${f(2.67)}` }
        ]
      };
    }
    if (id === 'framingham') {
      return {
        min: 0,
        max: 40,
        ticks: [0, 10, 20, 30, 40],
        tickLabels: [0, 10, 20, 30, `${f(40)}+`],
        bands: [
          { from: 0, to: 10, label: L('کم', 'Low'), tone: 'normal', rangeLabel: `< ${f(10)}${L('٪', '%')}` },
          { from: 10, to: 20, label: L('متوسط', 'Intermediate'), tone: 'warn', rangeLabel: `${f(10)}–<${f(20)}${L('٪', '%')}` },
          { from: 20, to: 40, label: L('بالا', 'High'), tone: 'danger', rangeLabel: `≥ ${f(20)}${L('٪', '%')}` }
        ]
      };
    }
    if (id === 'bmi') {
      return {
        min: 10,
        max: 50,
        ticks: [10, 18.5, 25, 30, 50],
        tickLabels: [10, 18.5, 25, 30, `${f(50)}+`],
        bands: [
          { from: 10, to: 18.5, label: L('کمبود وزن', 'Underweight'), tone: 'info', rangeLabel: `< ${f(18.5)}` },
          { from: 18.5, to: 25, label: L('وزن طبیعی', 'Normal weight'), tone: 'normal', rangeLabel: `${f(18.5)}–${f(24.9)}` },
          { from: 25, to: 30, label: L('اضافه‌وزن', 'Overweight'), tone: 'warn', rangeLabel: `${f(25)}–${f(29.9)}` },
          { from: 30, to: 50, label: L('چاقی', 'Obesity'), tone: 'danger', rangeLabel: `≥ ${f(30)}` }
        ]
      };
    }
    return {
      min: 0,
      max: 120,
      ticks: [0, 15, 30, 45, 60, 90, 120],
      tickLabels: [0, 15, 30, 45, 60, 90, `${f(120)}+`],
      bands: [
        { from: 0, to: 15, label: 'G5 — ' + L('نارسایی کلیه', 'kidney failure'), tone: 'danger', rangeLabel: `< ${f(15)}` },
        { from: 15, to: 30, label: 'G4 — ' + L('کاهش شدید', 'severe decrease'), tone: 'danger', rangeLabel: `${f(15)}–${f(29)}` },
        { from: 30, to: 45, label: 'G3b — ' + L('کاهش متوسط تا شدید', 'moderate to severe decrease'), tone: 'warn', rangeLabel: `${f(30)}–${f(44)}` },
        { from: 45, to: 60, label: 'G3a — ' + L('کاهش خفیف تا متوسط', 'mild to moderate decrease'), tone: 'warn', rangeLabel: `${f(45)}–${f(59)}` },
        { from: 60, to: 90, label: 'G2 — ' + L('کاهش خفیف', 'mild decrease'), tone: 'normal', rangeLabel: `${f(60)}–${f(89)}` },
        { from: 90, to: 120, label: 'G1 — ' + L('طبیعی یا بالا', 'normal or high'), tone: 'normal', rangeLabel: `≥ ${f(90)}` }
      ]
    };
  }

  function renderCalcScale(id, options = {}) {
    let cfg = calcBaseScale(id);
    if (id === 'fib4' && options.older) {
      cfg = {
        ...cfg,
        ticks: [0, 2, 5],
        tickLabels: [0, 2, `${calcFmt(5)}+`],
        bands: [
          { from: 0, to: 2, label: L('کم‌خطر (آستانهٔ ۲٫۰)', 'Low risk (threshold 2.0)'), tone: 'normal', rangeLabel: `< ${calcFmt(2)}` },
          { from: 2, to: 5, label: L('بالاتر از آستانهٔ ۲٫۰', 'Above 2.0 threshold'), tone: 'warn', rangeLabel: `≥ ${calcFmt(2)}` }
        ]
      };
    }
    const hasValue = Number.isFinite(options.value);
    const value = hasValue ? Math.min(cfg.max, Math.max(cfg.min, options.value)) : null;
    const valueLabel = hasValue ? (options.valueLabel || calcFmt(value)) : '';
    const width = 420;
    const height = hasValue ? 98 : 78;
    const pad = 20;
    const trackY = hasValue ? 42 : 28;
    const trackH = 14;
    const x = (v) => pad + ((Math.min(cfg.max, Math.max(cfg.min, Number(v))) - cfg.min) / (cfg.max - cfg.min)) * (width - pad * 2);
    const clipId = `calcScaleClip-${++calcScaleSeq}`;
    const fmt = calcFmt;
    const bandsSvg = cfg.bands.map((band) =>
      `<rect class="calc-scale-band calc-scale-band--${band.tone}" x="${x(band.from).toFixed(2)}" y="${trackY}" width="${Math.max(0, x(band.to) - x(band.from)).toFixed(2)}" height="${trackH}" />`
    ).join('');
    const ticksSvg = cfg.ticks.map((tick, index) => {
      const tx = x(tick);
      const anchor = index === 0 ? 'start' : index === cfg.ticks.length - 1 ? 'end' : 'middle';
      const rawTick = cfg.tickLabels && cfg.tickLabels[index];
      const tickText = rawTick !== undefined
        ? (typeof rawTick === 'number' ? fmt(rawTick) : String(rawTick))
        : fmt(tick);
      return `<line class="calc-scale-tickline" x1="${tx.toFixed(2)}" x2="${tx.toFixed(2)}" y1="${trackY + trackH}" y2="${trackY + trackH + 5}" /><text class="calc-scale-tick" x="${tx.toFixed(2)}" y="${trackY + trackH + 21}" text-anchor="${anchor}">${escapeHtml(tickText)}</text>`;
    }).join('');
    const markerSvg = hasValue ? (() => {
      const mx = x(value);
      const labelX = Math.max(pad + 22, Math.min(width - pad - 22, mx));
      return `<line class="calc-scale-marker-line" x1="${mx.toFixed(2)}" x2="${mx.toFixed(2)}" y1="${trackY - 10}" y2="${trackY + trackH + 8}" /><circle class="calc-scale-marker" cx="${mx.toFixed(2)}" cy="${trackY + trackH / 2}" r="6" /><text class="calc-scale-value" x="${labelX.toFixed(2)}" y="${trackY - 15}" text-anchor="middle">${escapeHtml(valueLabel)}</text>`;
    })() : '';
    const activeIndex = hasValue
      ? (Number.isInteger(options.activeIndex)
        ? options.activeIndex
        : cfg.bands.findIndex((band, index) => value >= band.from && (value < band.to || (index === cfg.bands.length - 1 && value <= band.to))))
      : -1;
    const legend = cfg.bands.map((band, index) =>
      `<li${index === activeIndex ? ' class="is-active" aria-current="true"' : ''}><span class="calc-scale-dot calc-scale-dot--${band.tone}" aria-hidden="true"></span><span>${escapeHtml(band.label)}</span><small>${escapeHtml(band.rangeLabel)}</small>${index === activeIndex ? `<em class="calc-scale-current">${L('نتیجهٔ شما', 'Your result')}</em>` : ''}</li>`
    ).join('');
    const bandSummary = cfg.bands.map((band) => `${band.label} (${band.rangeLabel})`).join('، ');
    const bandSummaryEn = cfg.bands.map((band) => `${band.label} (${band.rangeLabel})`).join(', ');
    const ariaBase = L(`طیف تفسیر ${CALC_META[id].label} از ${fmt(cfg.min)} تا ${fmt(cfg.max)}: ${bandSummary}`, `${CALC_META[id].label} interpretation scale from ${fmt(cfg.min)} to ${fmt(cfg.max)}: ${bandSummaryEn}`);
    const ariaLabel = hasValue ? `${ariaBase}${L('؛ مقدار شما: ', '; your value: ')}${valueLabel}` : ariaBase;
    return `<div class="calc-scale${hasValue ? '' : ' calc-scale--preview'}">
      <svg class="calc-scale-svg" viewBox="0 0 ${width} ${height}" role="img" aria-label="${escapeHtml(ariaLabel)}" focusable="false">
        <defs><clipPath id="${clipId}"><rect x="${pad}" y="${trackY}" width="${width - pad * 2}" height="${trackH}" rx="6" /></clipPath></defs>
        <g clip-path="url(#${clipId})">${bandsSvg}</g>
        ${ticksSvg}
        ${markerSvg}
      </svg>
      <ul class="calc-scale-legend">${legend}</ul>
    </div>`;
  }

  function initCalculators() {
    if (!$('#calcTabs') || !$('#calcForm')) return;
    renderCalcIntro();
    renderCalcTabs();
    selectCalc('fib4');
  }

  function renderCalcIntro() {
    const el = $('#calcIntro');
    if (!el) return;
    el.innerHTML = `<div class="calc-intro-copy">
        <span class="calc-intro-kicker">${L('از عدد تا تصمیم', 'FROM NUMBER TO DECISION')}</span>
        <h3>${L('این ابزارها به شما کمک می‌کنند عدد را در زمینه ببینید، نه اینکه خودتان تشخیص بدهید.', 'These tools help you read a number in context — not diagnose yourself.')}</h3>
        <p>${L('هر ابزار یک پرسش بالینی را ساده می‌کند: چند ورودی رایج را به یک امتیاز و یک طیف تفسیر تبدیل می‌کند تا گفت‌وگوی آگاهانه‌تری با پزشک داشته باشید.', 'Each tool simplifies a clinical question: it turns a few routine inputs into a score and an interpretation band so you can have a more informed conversation with your doctor.')}</p>
      </div>
      <ol class="calc-steps">
        <li><span class="calc-step-num">${faNum(1)}</span><div><strong>${L('ورودی‌ها را وارد کنید', 'Enter the inputs')}</strong><small>${L('سن، جنس، فشار خون و نتیجهٔ آزمایش‌های پایه', 'Age, sex, blood pressure and routine lab values')}</small></div></li>
        <li><span class="calc-step-num">${faNum(2)}</span><div><strong>${L('طیف امتیاز را ببینید', 'See the score band')}</strong><small>${L('جایگاه عدد روی طیف تفسیر', 'Where the number sits on the scale')}</small></div></li>
        <li><span class="calc-step-num">${faNum(3)}</span><div><strong>${L('با پزشک تصمیم بگیرید', 'Decide with your doctor')}</strong><small>${L('این ابزار آموزشی است و جای تشخیص یا درمان را نمی‌گیرد', 'Educational aids, not diagnosis or treatment')}</small></div></li>
      </ol>`;
  }

  function renderCalcAbout(id) {
    const el = $('#calcAbout');
    if (!el) return;
    const meta = CALC_META[id];
    el.innerHTML = `<div class="calc-about-card">
        <span class="calc-about-kicker">${L('این شاخص چیست؟', 'WHAT IS THIS SCORE?')}</span>
        <h3>${meta.question}</h3>
        <p class="aud-public-only">${meta.aboutPublic}</p>
        <p class="aud-pro-only">${meta.aboutPro}</p>
        <p class="calc-about-help"><strong>${L('چه کمکی می‌کند؟', 'How it helps')}:</strong> ${meta.helps}</p>
        <p class="calc-about-limit"><strong>${L('مهم است بدانید', 'Important to know')}:</strong> ${meta.limitPublic}</p>
      </div>
      <div class="calc-band-guide">
        <span class="calc-about-kicker">${L('طیف تفسیر', 'INTERPRETATION SCALE')}</span>
        ${renderCalcScale(id)}
      </div>`;
  }

  function renderCalcTabs() {
    const tabs = $('#calcTabs');
    if (!tabs) return;
    tabs.innerHTML = CALC_ORDER.map((id, index) => {
      const meta = CALC_META[id];
      const selected = id === activeCalc;
      return `<button type="button" class="calc-tab" role="tab" id="calc-tab-${id}" data-calc="${id}" aria-selected="${selected}" aria-controls="calcPanel" tabindex="${selected ? '0' : '-1'}">
        <span class="calc-tab-icon" aria-hidden="true"><svg class="icon"><use href="#${meta.icon}"></use></svg></span>
        <span class="calc-tab-copy">
          <span class="calc-tab-head"><strong class="calc-tab-label">${meta.label}</strong><small>${meta.small}</small></span>
          <span class="calc-tab-question">${meta.question}</span>
        </span>
        <span class="calc-tab-index" aria-hidden="true">${faNum(index + 1)}</span>
      </button>`;
    }).join('');
    $$('.calc-tab', tabs).forEach((button) => {
      button.addEventListener('click', () => selectCalc(button.dataset.calc));
      button.addEventListener('keydown', (event) => {
        const current = CALC_ORDER.indexOf(button.dataset.calc);
        let next = current;
        if (event.key === 'ArrowLeft') next = (current - 1 + CALC_ORDER.length) % CALC_ORDER.length;
        if (event.key === 'ArrowRight') next = (current + 1) % CALC_ORDER.length;
        if (event.key === 'Home') next = 0;
        if (event.key === 'End') next = CALC_ORDER.length - 1;
        if (next === current) return;
        event.preventDefault();
        selectCalc(CALC_ORDER[next], true);
      });
    });
  }

  function selectCalc(id, focusTab = false) {
    if (!CALC_META[id]) id = 'fib4';
    activeCalc = id;
    $$('.calc-tab').forEach((button) => {
      const selected = button.dataset.calc === id;
      button.setAttribute('aria-selected', String(selected));
      button.tabIndex = selected ? 0 : -1;
      if (selected && focusTab) button.focus({ preventScroll: true });
    });
    const panel = $('#calcPanel');
    if (panel) panel.setAttribute('aria-labelledby', `calc-tab-${id}`);
    const notes = $('#calcNotes');
    if (notes) {
      notes.innerHTML = `<svg class="icon" aria-hidden="true"><use href="#icon-info"></use></svg><div>${CALC_META[id].notes}</div>`;
      persianizeNumbers(notes);
    }
    renderCalcAbout(id);
    if (id === 'fib4') renderFib4();
    else if (id === 'framingham') renderFramingham();
    else if (id === 'bmi') renderBmi();
    else renderEgfr();
  }

  function emptyResult() {
    return `<div class="calc-result-empty"><svg class="icon" aria-hidden="true"><use href="#icon-calculator"></use></svg><p>${CALC_META[activeCalc].empty}</p></div>`;
  }

  function formTitle(meta) {
    return `<h3 class="calc-form-title">${meta.title}</h3><p class="calc-form-help">${meta.help}</p>`;
  }

  function field(label, id, unit, options = {}) {
    const full = options.full ? ' calc-field--full' : '';
    const type = options.select ? '' : ' inputmode="decimal" autocomplete="off"';
    const control = options.select
      ? `<select class="calc-select" id="${id}">${options.select}</select>`
      : `<div class="calc-input-wrap"><input class="calc-input" type="text" id="${id}"${type} placeholder="${escapeHtml(options.placeholder || '')}" /><span class="calc-unit" id="${id}Unit">${unit || ''}</span></div>`;
    return `<div class="calc-field${full}"><label for="${id}">${label}</label>${control}</div>`;
  }

  function formActions() {
    return `<div class="calc-actions"><button type="submit" class="btn btn-primary"><svg class="icon" aria-hidden="true"><use href="#icon-calculator"></use></svg>${L('محاسبه', 'Calculate')}</button><button type="button" class="btn btn-outline calc-reset" id="calcResetBtn">${L('پاک کردن', 'Clear')}</button></div><div class="calc-error" id="calcErrors" role="alert" hidden></div>`;
  }

  function bindReset() {
    const reset = $('#calcResetBtn');
    if (!reset) return;
    reset.addEventListener('click', () => {
      selectCalc(activeCalc);
      const first = $('#calcForm input, #calcForm select');
      if (first) first.focus({ preventScroll: true });
    });
  }

  function clearErrors() {
    const box = $('#calcErrors');
    if (box) {
      box.hidden = true;
      box.innerHTML = '';
    }
    $$('.calc-input', $('#calcForm')).forEach((input) => input.setAttribute('aria-invalid', 'false'));
  }

  function showErrors(errors) {
    const box = $('#calcErrors');
    if (!box) return;
    box.innerHTML = `<svg class="icon" aria-hidden="true"><use href="#icon-info"></use></svg><span>${errors.map(escapeHtml).join(' ')}</span>`;
    box.hidden = false;
    const panel = $('#calcResultPanel');
    if (panel) {
      panel.innerHTML = `<div class="calc-result-empty"><svg class="icon" aria-hidden="true"><use href="#icon-info"></use></svg><p>${L('مقادیر واردشده معتبر نیستند؛ لطفاً پیام خطا را اصلاح کنید تا نتیجه نمایش داده شود.', 'The entered values are invalid; fix the error message to show a result.')}</p></div>`;
    }
  }

  function readNumber(id) {
    const input = document.getElementById(id);
    return input ? parseNumericInput(input.value) : NaN;
  }

  function markInvalid(id) {
    const input = document.getElementById(id);
    if (input) input.setAttribute('aria-invalid', 'true');
  }

  function validateNumber(errors, id, label, min, max) {
    const value = readNumber(id);
    if (!Number.isFinite(value)) {
      markInvalid(id);
      errors.push(L(`${label} را به صورت عدد وارد کنید.`, `${label} must be entered as a number.`));
      return null;
    }
    if (value < min || value > max) {
      markInvalid(id);
      errors.push(L(`${label} باید بین ${fa(min)} و ${fa(max)} باشد.`, `${label} must be between ${fa(min)} and ${fa(max)}.`));
      return null;
    }
    return value;
  }

  function resultMarkup({ value, unit, band, tone, icon, plain, limit, nextStep, pro, links, scaleHtml, extraPublic, relatedHtml }) {
    const iconId = icon || (tone === 'normal' ? 'check' : 'info');
    return `<div class="calc-result">
      <div class="calc-result-top">
        <div>
          <p class="calc-result-title">${CALC_META[activeCalc].title}</p>
          <p class="calc-result-value">${value}<small>${unit}</small></p>
        </div>
        <span class="calc-band calc-band--${tone}"><svg class="icon" aria-hidden="true"><use href="#icon-${iconId}"></use></svg>${band}</span>
      </div>
      ${scaleHtml || ''}
      ${scaleHtml ? `<p class="calc-scale-note">${L('این طیف تفسیری آموزشی است؛ تشخیص نیست و باید با پزشک مرور شود.', 'This is an educational interpretation band, not a diagnosis; review it with your doctor.')}</p>` : ''}
      <div class="calc-result-public aud-public-only">
        <section class="calc-insight-card calc-insight-card--primary">
          <span class="calc-insight-kicker">${L('در یک نگاه', 'AT A GLANCE')}</span>
          <p class="calc-result-summary">${plain}</p>
        </section>
        <div class="calc-insight-grid">
          <section class="calc-insight-card calc-insight-card--limit">
            <span class="calc-insight-kicker">${L('چه چیزی را نشان نمی‌دهد؟', 'WHAT IT DOES NOT MEAN')}</span>
            <p>${limit || ''}</p>
          </section>
          <section class="calc-insight-card calc-insight-card--next">
            <span class="calc-insight-kicker">${L('قدم بعدی', 'TYPICAL NEXT STEP')}</span>
            <p>${nextStep || ''}</p>
          </section>
        </div>
        ${extraPublic || ''}
      </div>
      <div class="calc-result-pro aud-pro-only">${pro}</div>
      ${relatedHtml || ''}
      <div class="calc-result-actions">${links || ''}<button type="button" class="text-btn calc-clear-result">${L('پاک کردن نتیجه', 'Clear result')}</button></div>
    </div>`;
  }

  function renderResult(html) {
    const panel = $('#calcResultPanel');
    if (!panel) return;
    panel.innerHTML = html;
    const clear = $('.calc-clear-result', panel);
    if (clear) {
      clear.addEventListener('click', () => {
        selectCalc(activeCalc);
        const first = $('#calcForm input, #calcForm select');
        if (first) first.focus({ preventScroll: true });
      });
    }
  }

  /* ---------- FIB-4 ---------- */
  function renderFib4() {
    const meta = CALC_META.fib4;
    const formEl = $('#calcForm');
    formEl.innerHTML = `${formTitle(meta)}
      <form novalidate>
        <div class="calc-fields">
          ${field(L('سن (سال)', 'Age (years)'), 'fibAge', L('سال', 'years'), { placeholder: L('مثلاً ۴۵', 'e.g. 45') })}
          ${field(L('پلاکت (×۱۰⁹/L)', 'Platelets (×10⁹/L)'), 'fibPlt', '×10⁹/L', { placeholder: L('مثلاً ۲۵۰', 'e.g. 250') })}
          ${field('AST (U/L)', 'fibAst', 'U/L', { placeholder: L('مثلاً ۳۰', 'e.g. 30') })}
          ${field('ALT (U/L)', 'fibAlt', 'U/L', { placeholder: L('مثلاً ۳۵', 'e.g. 35') })}
        </div>
        ${formActions()}
      </form>
      <p class="calc-form-help" style="margin-top:.6rem">${L('اگر پلاکت را به‌صورت تعداد در میکرولیتر وارد کنید (مثلاً ۲۵۰۰۰۰)، به ×۱۰⁹/L تبدیل می‌شود.', 'If you enter platelets as cells per µL (e.g. 250000), the value is converted to ×10⁹/L.')}</p>`;
    $('#calcResultPanel').innerHTML = emptyResult();
    bindReset();
    const form = $('form', formEl);

    form.addEventListener('submit', (event) => {
      event.preventDefault();
      clearErrors();
      const errors = [];
      const age = validateNumber(errors, 'fibAge', L('سن', 'Age'), 18, 100);
      const ast = validateNumber(errors, 'fibAst', 'AST', 5, 2000);
      const alt = validateNumber(errors, 'fibAlt', 'ALT', 5, 2000);
      // Accept common reporting as cells/µL and convert to ×10⁹/L.
      const rawPlt = readNumber('fibPlt');
      let pltNormalized = false;
      if (Number.isFinite(rawPlt) && rawPlt > 1000) {
        if (rawPlt <= 1000000) {
          pltNormalized = true;
          const pltInput = $('#fibPlt');
          if (pltInput) pltInput.value = String(rawPlt / 1000);
        } else {
          errors.push(L('پلاکت را به ×۱۰⁹/L (مثلاً ۲۵۰) یا تعداد در میکرولیتر (مثلاً ۲۵۰۰۰۰) وارد کنید.', 'Enter platelets as ×10⁹/L (e.g. 250) or as cells per µL (e.g. 250000).'));
          markInvalid('fibPlt');
        }
      }
      const plt = errors.length ? null : validateNumber(errors, 'fibPlt', L('پلاکت', 'Platelets'), 10, 1000);

      if (errors.length) {
        showErrors(errors);
        return;
      }

      const score = (age * ast) / (plt * Math.sqrt(alt));
      const older = age >= 65;
      let band;
      let tone;
      if (older) {
        band = score < 2 ? L('کم‌خطر (آستانهٔ ۲٫۰)', 'Low risk (threshold 2.0)') : L('بالاتر از آستانهٔ ۲٫۰', 'Above the 2.0 threshold');
        tone = score < 2 ? 'normal' : 'warn';
      } else if (score < 1.3) {
        band = L('کم‌خطر', 'Low risk');
        tone = 'normal';
      } else if (score <= 2.67) {
        band = L('نامشخص', 'Indeterminate');
        tone = 'warn';
      } else {
        band = L('پرخطر', 'High risk');
        tone = 'danger';
      }
      const bandKey = older ? (score < 2 ? 'low' : 'mid') : score < 1.3 ? 'low' : score <= 2.67 ? 'mid' : 'high';
      const activeIndex = older ? (score < 2 ? 0 : 1) : bandKey === 'low' ? 0 : bandKey === 'mid' ? 1 : 2;
      const plain = older
        ? L(`در سن ۶۵ سال یا بیشتر، آستانهٔ ۲٫۰ برای «کم‌خطر» استفاده می‌شود. نتیجهٔ شما ${score < 2 ? 'زیر این آستانه' : 'بالاتر از این آستانه'} است؛ این یک ابزار غربالگری است، نه تشخیص، و باید توسط پزشک در زمینهٔ سابقه و آزمایش‌های شما تفسیر شود.`, `At age 65 or older, a threshold of 2.0 is used for “low risk”. Your result is ${score < 2 ? 'below' : 'above'} this threshold; this is a screening tool, not a diagnosis, and should be interpreted by a doctor alongside your history and tests.`)
        : score < 1.3
          ? L('احتمال فیبروز پیشرفتهٔ کبدی در گروه شما کم است. FIB-4 یک شاخص غربالگری است؛ عدد پایین به‌تنهایی کبد را «سالم» ثابت نمی‌کند و باید در زمینهٔ سابقه و آزمایش‌های شما توسط پزشک تفسیر شود.', 'The likelihood of advanced liver fibrosis in your group is low. FIB-4 is a screening index; a low number alone does not prove the liver is healthy and should be interpreted by a doctor alongside your history and tests.')
          : score <= 2.67
            ? L('نتیجه در محدودهٔ نامشخص است؛ این محدوده نه کم‌خطر است نه پرخطر. پزشک ممکن است آزمایش تکمیلی یا ارزیابی بیشتری درخواست کند و دربارهٔ آن با شما گفت‌وگو کند.', 'The result is in the indeterminate range; this zone is neither low nor high risk. Your doctor may request additional tests or further assessment and discuss the result with you.')
            : L('نتیجه در محدودهٔ پرخطر است؛ این به‌معنی تشخیص قطعی نیست. عدد بالاتر نشان می‌دهد احتمال بیشتری در گروه افراد با شرایط مشابه وجود دارد و بررسی تخصصی بیشتر (مثلاً الاستوگرافی) با پزشک لازم است.', 'The result is in the high-risk range; this is not a definite diagnosis. A higher number indicates a greater likelihood in people with similar characteristics, and further specialist assessment (such as elastography) with your doctor is needed.');
      const nextStep = older
        ? (score < 2
          ? L('دربارهٔ تکرار آزمایش و پیگیری دوره‌ای با پزشک صحبت کنید.', 'Discuss repeat testing and routine follow-up with your doctor.')
          : L('این نتیجه را با پزشک مرور کنید؛ ممکن است ارزیابی تخصصی بیشتری لازم باشد.', 'Review this result with your doctor; further specialist assessment may be needed.'))
        : score < 1.3
          ? L('دربارهٔ لزوم تکرار آزمایش و پیگیری با پزشک صحبت کنید.', 'Discuss whether repeat testing or routine follow-up is appropriate with your doctor.')
          : score <= 2.67
            ? L('پزشک ممکن است آزمایش تکمیلی یا ارزیابی بیشتری درخواست کند؛ این نتیجه به‌تنهایی تشخیص نیست.', 'Your doctor may request additional tests or further assessment; this result alone is not a diagnosis.')
            : L('برای بررسی تخصصی بیشتر (مثلاً الاستوگرافی) با پزشک مشورت کنید.', 'Discuss further specialist assessment (such as elastography) with your doctor.');
      const pro = [
        proSection(L('مدل و محاسبه', 'MODEL & CALCULATION'), `<p lang="en" dir="ltr">FIB-4 = (age × AST) / (platelets × √ALT) = (${age} × ${ast}) / (${plt} × √${alt}) = ${score.toFixed(2)}</p><p>${L('پلاکت بر حسب ×۱۰⁹/L و آنزیم‌ها بر حسب U/L وارد می‌شوند؛ AST و ALT آنزیم‌های کبدی‌اند.', 'Platelets are expressed as ×10⁹/L and enzymes as U/L; AST and ALT are liver enzymes.')}${pltNormalized ? L(' پلاکت از تعداد در میکرولیتر به ×۱۰⁹/L تبدیل شد.', ' Platelets were converted from cells per µL to ×10⁹/L.') : ''}</p>`),
        proSection(L('آستانه‌ها و تفسیر', 'THRESHOLDS & INTERPRETATION'), `<p>${older ? L(`سن ≥۶۵: آستانهٔ پایین ۲٫۰ (McPherson ۲۰۱۷) اعمال شد؛ نتیجهٔ فعلی ${score < 2 ? 'زیر' : 'بالای'} این آستانه است. آستانه‌های رایج دیگر: <۱٫۳۰ برای رد کردن و >۲٫۶۷ برای مطرح کردن فیبروز پیشرفته.`, `Age ≥65: the lower cutoff of 2.0 (McPherson 2017) was applied; the current result is ${score < 2 ? 'below' : 'above'} this cutoff. Other common cutoffs: <1.30 to rule out and >2.67 to suggest advanced fibrosis.`) : L('آستانه‌های رایج: <۱٫۳۰ برای رد کردن فیبروز پیشرفته، ۱٫۳۰–۲٫۶۷ نامشخص و >۲٫۶۷ برای مطرح کردن فیبروز پیشرفته. محدودهٔ نامشخص معمولاً به ارزیابی مرحلهٔ دوم نیاز دارد.', 'Common cutoffs: <1.30 to rule out advanced fibrosis, 1.30–2.67 indeterminate and >2.67 to suggest advanced fibrosis. The indeterminate zone usually needs second-line assessment.')}</p>`),
        proSection(L('کاربرد بالینی و محدودیت‌ها', 'CLINICAL USE & LIMITATIONS'), `<p>${L('FIB-4 برای غربالگری غیرتهاجمی در بزرگسالان با MASLD یا هپاتیت مزمن B/C استفاده می‌شود و تشخیص فیبروز یا سیروز نیست. در هپاتیت حاد، سیروز شناخته‌شده، ترومبوسیتوپنی غیرکبدی و نوسان AST/ALT تفسیر محدود دارد. اعتبار آن در سن زیر ۳۵ سال کمتر است. در موارد نامشخص، پزشک ممکن است ارزیابی مرحلهٔ دوم مانند الاستوگرافی یا ELF را در نظر بگیرد؛ این ابزار جایگزین آن نیست.', 'FIB-4 is used for non-invasive screening in adults with MASLD or chronic hepatitis B/C and is not a diagnosis of fibrosis or cirrhosis. Interpretation is limited in acute hepatitis, known cirrhosis, non-hepatic thrombocytopenia and fluctuating AST/ALT. Validity is weaker under age 35. In indeterminate cases, clinicians may consider second-line assessment such as elastography or ELF; this tool does not replace it.')}${age < 35 ? L(' برای این فرد سن <۳۵ سال است؛ به اعتبار محدود شاخص توجه کنید.', ' This person is aged <35; note the limited validity of the index.') : ''}</p>`),
        proSection(L('منبع', 'REFERENCE'), `<p lang="en" dir="ltr">Sterling et al., Hepatology 2006; McPherson et al., J Hepatol 2017.</p>`)
      ].join('');
      const links = `<a class="calc-result-link" href="#test/lft">${L('برگهٔ LFT', 'LFT sheet')}</a><a class="calc-result-link" href="#test/cbc">${L('برگهٔ CBC (پلاکت)', 'CBC sheet (platelets)')}</a>`;
      renderResult(resultMarkup({
        value: fa(score.toFixed(2)), unit: L('امتیاز', 'score'), band, tone, plain, limit: meta.limitPublic, nextStep, pro, links,
        scaleHtml: renderCalcScale('fib4', { value: score, valueLabel: fa(score.toFixed(2)), older, activeIndex }),
        relatedHtml: renderCalcRelated('fib4', bandKey)
      }));
    });
  }

  /* ---------- Framingham 10-year general CVD (D'Agostino 2008, laboratory model) ---------- */
  const FRAMINGHAM = {
    male: { age: 3.06117, tc: 1.12370, hdl: -0.93263, sbpUntreated: 1.93303, sbpTreated: 1.99881, smoker: 0.65451, diabetes: 0.57367, mean: 23.9802, s0: 0.88936 },
    female: { age: 2.32888, tc: 1.20904, hdl: -0.70833, sbpUntreated: 2.76157, sbpTreated: 2.82263, smoker: 0.52873, diabetes: 0.69154, mean: 26.1931, s0: 0.95012 }
  };

  function renderFramingham() {
    const meta = CALC_META.framingham;
    const formEl = $('#calcForm');
    formEl.innerHTML = `${formTitle(meta)}
      <form novalidate>
        <div class="calc-fields">
          ${field(L('جنسیت', 'Sex'), 'framSex', '', { select: `<option value="male">${L('مرد', 'Male')}</option><option value="female">${L('زن', 'Female')}</option>` })}
          ${field(L('سن (۳۰ تا ۷۴ سال)', 'Age (30–74 years)'), 'framAge', L('سال', 'years'), { placeholder: L('مثلاً ۵۰', 'e.g. 50') })}
          ${field(L('واحد کلسترول', 'Cholesterol unit'), 'framCholUnit', '', { select: '<option value="mg">mg/dL</option><option value="mmol">mmol/L</option>' })}
          ${field(L('کلسترول تام (TC)', 'Total cholesterol (TC)'), 'framTC', 'mg/dL', { placeholder: L('مثلاً ۲۰۰', 'e.g. 200') })}
          ${field('HDL-C', 'framHDL', 'mg/dL', { placeholder: L('مثلاً ۵۰', 'e.g. 50') })}
          ${field(L('فشار خون سیستولیک (SBP)', 'Systolic blood pressure (SBP)'), 'framSBP', 'mmHg', { placeholder: L('مثلاً ۱۲۰', 'e.g. 120') })}
          <div class="calc-checks">
            <label class="calc-check"><input type="checkbox" id="framBPTreat" /> ${L('درمان دارویی فشار خون', 'Blood-pressure medication')}</label>
            <label class="calc-check"><input type="checkbox" id="framSmoke" /> ${L('سیگاری در سال گذشته', 'Smoker in the past year')}</label>
            <label class="calc-check"><input type="checkbox" id="framDM" /> ${L('دیابت', 'Diabetes')}</label>
          </div>
        </div>
        ${formActions()}
      </form>`;
    $('#calcResultPanel').innerHTML = emptyResult();

    const unitSelect = $('#framCholUnit');
    const updateUnits = () => {
      const unit = unitSelect?.value === 'mmol' ? 'mmol/L' : 'mg/dL';
      ['framTCUnit', 'framHDLUnit'].forEach((id) => {
        const el = document.getElementById(id);
        if (el) el.textContent = unit;
      });
    };
    if (unitSelect) unitSelect.addEventListener('change', updateUnits);
    updateUnits();
    bindReset();
    const form = $('form', formEl);

    form.addEventListener('submit', (event) => {
      event.preventDefault();
      clearErrors();
      const errors = [];
      const sex = $('#framSex')?.value === 'female' ? 'female' : 'male';
      const unit = unitSelect?.value === 'mmol' ? 'mmol' : 'mg';
      const age = validateNumber(errors, 'framAge', L('سن', 'Age'), 30, 74);
      const tc = validateNumber(errors, 'framTC', L('کلسترول تام', 'Total cholesterol'), unit === 'mmol' ? 2.59 : 100, unit === 'mmol' ? 10.34 : 400);
      const hdl = validateNumber(errors, 'framHDL', 'HDL-C', unit === 'mmol' ? 0.52 : 20, unit === 'mmol' ? 2.59 : 100);
      const sbp = validateNumber(errors, 'framSBP', L('فشار خون سیستولیک', 'Systolic blood pressure'), 80, 220);
      if (errors.length) {
        showErrors(errors);
        return;
      }
      const tcMg = unit === 'mmol' ? tc * 38.67 : tc;
      const hdlMg = unit === 'mmol' ? hdl * 38.67 : hdl;
      const bpTreated = Boolean($('#framBPTreat')?.checked);
      const smoker = Boolean($('#framSmoke')?.checked);
      const diabetes = Boolean($('#framDM')?.checked);
      const c = FRAMINGHAM[sex];
      const logS = c.age * Math.log(age)
        + c.tc * Math.log(tcMg)
        + c.hdl * Math.log(hdlMg)
        + (bpTreated ? c.sbpTreated : c.sbpUntreated) * Math.log(sbp)
        + (smoker ? c.smoker : 0)
        + (diabetes ? c.diabetes : 0);
      const rawRisk = 1 - Math.pow(c.s0, Math.exp(logS - c.mean));
      const risk = Math.max(0.001, Math.min(0.999, rawRisk));
      const rawPercent = rawRisk * 100;
      const percent = risk * 100;
      const band = percent < 10 ? L('کم', 'Low') : percent < 20 ? L('متوسط', 'Intermediate') : L('بالا', 'High');
      const tone = percent < 10 ? 'normal' : percent < 20 ? 'warn' : 'danger';
      const displayPercent = rawPercent < 0.1
        ? L('&lt;۰٫۱', '&lt;0.1')
        : rawPercent > 99.9
          ? L('&gt;۹۹٫۹', '&gt;99.9')
          : fa(percent.toFixed(1));
      const scalePercent = Math.min(40, Math.max(0, rawPercent));
      const scaleLabel = rawPercent > 40
        ? `${L('≥ ', '≥ ')}${faNum(40)}${L('٪', '%')}`
        : `${fa(rawPercent.toFixed(1))}${L('٪', '%')}`;
      const bandKey = percent < 10 ? 'low' : percent < 20 ? 'mid' : 'high';
      const activeIndex = bandKey === 'low' ? 0 : bandKey === 'mid' ? 1 : 2;
      const plain = percent < 10
        ? L('خطر تخمینی ۱۰ سالهٔ بیماری قلبی‌عروقی در دستهٔ کم است. عواملی مانند سن، جنس، چربی خون، فشار خون، سیگار و دیابت در این تخمین نقش دارند. این عدد میانگین خطر در گروهی از افراد با شرایط مشابه است، نه پیش‌بینی قطعی برای شما؛ دربارهٔ دارو یا تغییر سبک زندگی با پزشک صحبت کنید.', 'Estimated 10-year cardiovascular disease risk is low. Factors such as age, sex, blood lipids, blood pressure, smoking and diabetes contribute to this estimate. It is the average risk in a group of people with similar values, not a definite prediction for you; discuss medication or lifestyle decisions with your doctor.')
        : percent < 20
          ? L('خطر تخمینی ۱۰ سالهٔ بیماری قلبی‌عروقی در دستهٔ متوسط است. این یعنی احتمال بروز بیماری قلبی‌عروقی در گروه افراد با شرایط مشابه شما بیشتر از گروه کم‌خطر است. این عدد یک احتمال جمعیتی است؛ دربارهٔ کنترل فشار خون، چربی، سیگار و دیابت با پزشک صحبت کنید.', 'Estimated 10-year cardiovascular disease risk is intermediate. This means the likelihood of cardiovascular disease in people with values similar to yours is higher than in the low-risk group. This is a population probability; discuss blood pressure, cholesterol, smoking and diabetes control with your doctor.')
          : L('خطر تخمینی ۱۰ سالهٔ بیماری قلبی‌عروقی در دستهٔ بالا است. عدد بالا نشان‌دهندهٔ احتمال بیشتر در گروه افراد با شرایط مشابه است، نه تشخیص قطعی؛ برای ارزیابی و برنامهٔ پیشگیری با پزشک مشورت کنید.', 'Estimated 10-year cardiovascular disease risk is high. A high number indicates a greater likelihood in people with similar values, not a definite diagnosis; discuss assessment and a prevention plan with your doctor.');
      const nextStep = percent < 10
        ? L('با پزشک دربارهٔ حفظ عوامل خطر سالم و پیگیری دوره‌ای صحبت کنید.', 'Talk with your doctor about maintaining healthy risk factors and routine follow-up.')
        : percent < 20
          ? L('دربارهٔ کنترل فشار خون، چربی، سیگار و دیابت با پزشک صحبت کنید.', 'Talk with your doctor about blood pressure, cholesterol, smoking and diabetes control.')
          : L('برای ارزیابی کامل و برنامهٔ پیشگیری با پزشک مشورت کنید.', 'Discuss a full assessment and prevention plan with your doctor.');
      const coefItems = [
        ['β_age', c.age], ['β_TC', c.tc], ['β_HDL', c.hdl],
        ['β_SBP untreated', c.sbpUntreated], ['β_SBP treated', c.sbpTreated],
        ['β_smoker', c.smoker], ['β_diabetes', c.diabetes],
        ['mean', c.mean], ['S0', c.s0]
      ].map(([name, value]) => `<li><span>${name}</span><span>${value}</span></li>`).join('');
      const pro = [
        proSection(L('مدل و محاسبه', 'MODEL & CALCULATION'), `<p lang="en" dir="ltr">S = ${c.age}·ln(${age}) + ${c.tc}·ln(${tcMg.toFixed(1)}) + (${c.hdl})·ln(${hdlMg.toFixed(1)}) + ${bpTreated ? c.sbpTreated : c.sbpUntreated}·ln(${sbp})${smoker ? ` + ${c.smoker}` : ''}${diabetes ? ` + ${c.diabetes}` : ''} = ${logS.toFixed(4)}</p><p lang="en" dir="ltr">Risk = 1 − S0^exp(S − mean) = 1 − ${c.s0}^exp(${logS.toFixed(4)} − ${c.mean}) = ${(risk * 100).toFixed(1)}%</p><ul class="calc-coef-list" lang="en" dir="ltr" aria-label="${L('ضرایب مدل برای جنس انتخاب‌شده', 'Model coefficients for the selected sex')}">${coefItems}</ul><p>${L('مدل عمومی CVD بزرگسالان', 'Adult general CVD model')} (<span lang="en">D’Agostino 2008; Circulation 117:743</span>).${unit === 'mmol' ? L(' TC و HDL از mmol/L به mg/dL تبدیل شدند.', ' TC and HDL were converted from mmol/L to mg/dL.') : ''}</p>`),
        proSection(L('آستانه‌ها و تفسیر', 'THRESHOLDS & INTERPRETATION'), `<p>${L('آستانه‌های آموزشی این صفحه: <۱۰٪ کم، ۱۰–<۲۰٪ متوسط، ≥۲۰٪ بالا. در مقالهٔ اصلی محدودهٔ متوسط ۶–۲۰٪ نیز مطرح شده و آستانه‌ها در راهنماها متفاوت‌اند؛ این دسته‌بندی توصیهٔ راهنمای خاصی نیست.', 'Educational thresholds on this page: <10% low, 10–<20% intermediate, ≥20% high. The original paper also used a 6–20% intermediate range, and guideline cutoffs vary; this grouping is not a specific guideline recommendation.')}</p>`),
        proSection(L('اعتبار و محدودیت‌ها', 'VALIDITY & LIMITATIONS'), `<p>${L('مدل برای بزرگسالان ۳۰ تا ۷۴ سال بدون سابقهٔ CVD ساخته شده و خروجی آن احتمال ۱۰ سالهٔ مرگ کرونری، MI، سکته، نارسایی قلب و بیماری عروق محیطی است. این یک برآورد جمعیتی است، نه پیش‌بینی شخصی، و در جمعیت ایران اعتبارسنجی نشده است. برای افراد با سابقهٔ CVD، بیماری کلیوی، LDL یا Lp(a) بالا یا عوامل خطر نادر جایگزین ارزیابی اختصاصی نیست؛ مقادیر چربی تحت درمان استاتین ممکن است خطر را کم‌برآورد کنند.', 'The model was developed for adults aged 30–74 without prior CVD; its outcome is 10-year risk of coronary death, MI, stroke, heart failure and peripheral arterial disease. It is a population estimate, not a personal prediction, and has not been validated in the Iranian population. For people with prior CVD, kidney disease, high LDL or Lp(a), or rare risk factors, it does not replace individual assessment; lipids on statin treatment may underestimate risk.')}</p>`),
        proSection(L('منبع', 'REFERENCE'), `<p lang="en" dir="ltr">D’Agostino RB Sr et al., Circulation 2008;117:743–753.</p>`)
      ].join('');
      const links = `<a class="calc-result-link" href="#test/lipid">${L('برگهٔ Lipid', 'Lipid sheet')}</a><a class="calc-result-link" href="#test/fbs">${L('برگهٔ FBS', 'FBS sheet')}</a>`;
      renderResult(resultMarkup({
        value: displayPercent, unit: L('٪ در ۱۰ سال', '% over 10 years'), band, tone, plain, limit: meta.limitPublic, nextStep, pro, links,
        scaleHtml: renderCalcScale('framingham', { value: scalePercent, valueLabel: scaleLabel, activeIndex }),
        extraPublic: renderRiskPeople(rawPercent, tone),
        relatedHtml: renderCalcRelated('framingham', bandKey)
      }));
    });
  }

  /* ---------- BMI ---------- */
  function renderBmi() {
    const meta = CALC_META.bmi;
    const formEl = $('#calcForm');
    formEl.innerHTML = `${formTitle(meta)}
      <form novalidate>
        <div class="calc-fields">
          ${field(L('وزن (کیلوگرم)', 'Weight (kg)'), 'bmiWeight', 'kg', { placeholder: L('مثلاً ۷۰', 'e.g. 70') })}
          ${field(L('قد (سانتی‌متر)', 'Height (cm)'), 'bmiHeight', 'cm', { placeholder: L('مثلاً ۱۷۵', 'e.g. 175') })}
        </div>
        ${formActions()}
      </form>`;
    $('#calcResultPanel').innerHTML = emptyResult();
    bindReset();
    $('form', formEl).addEventListener('submit', (event) => {
      event.preventDefault();
      clearErrors();
      const errors = [];
      const weight = validateNumber(errors, 'bmiWeight', L('وزن', 'Weight'), 20, 300);
      const height = validateNumber(errors, 'bmiHeight', L('قد', 'Height'), 100, 250);
      if (errors.length) {
        showErrors(errors);
        return;
      }
      const rawBmi = weight / ((height / 100) ** 2);
      const bmi = Number(rawBmi.toFixed(1));
      const band = bmi < 18.5 ? L('کمبود وزن', 'Underweight') : bmi < 25 ? L('وزن طبیعی', 'Normal weight') : bmi < 30 ? L('اضافه‌وزن', 'Overweight') : L('چاقی', 'Obesity');
      const tone = bmi < 18.5 ? 'warn' : bmi < 25 ? 'normal' : bmi < 30 ? 'warn' : 'danger';
      const bandKey = bmi < 18.5 ? 'under' : bmi < 25 ? 'normal' : bmi < 30 ? 'over' : 'obese';
      const activeIndex = bandKey === 'under' ? 0 : bandKey === 'normal' ? 1 : bandKey === 'over' ? 2 : 3;
      const plain = bmi < 18.5
        ? L('BMI شما در محدودهٔ کمبود وزن است. این شاخص فقط وزن و قد را می‌سنجد و دربارهٔ علت وزن پایین تصمیم نمی‌گیرد؛ وزن پایین می‌تواند دلایل مختلفی داشته باشد. دربارهٔ وضعیت تغذیه، علت کاهش وزن و آزمایش‌های مرتبط با پزشک صحبت کنید.', 'Your BMI is in the underweight range. BMI uses only weight and height and cannot determine the cause of low weight; low weight can have different causes. Discuss nutritional status, the cause of weight loss and related tests with your doctor.')
        : bmi < 25
          ? L('BMI شما در محدودهٔ وزن طبیعی است. این عدد توزیع چربی، تودهٔ عضلانی و آمادگی جسمانی را نشان نمی‌دهد و «طبیعی» بودن آن به‌تنهایی سلامت متابولیک را تضمین نمی‌کند. سبک زندگی فعال، تغذیهٔ متعادل و پیگیری دوره‌ای با پزشک همچنان مهم‌اند.', 'Your BMI is in the normal-weight range. BMI does not show fat distribution, muscle mass or physical fitness, and a “normal” value does not by itself guarantee metabolic health. An active lifestyle, balanced nutrition and routine follow-up with your doctor still matter.')
          : bmi < 30
            ? L('BMI شما در محدودهٔ اضافه‌وزن است. این شاخص یک غربالگری است، نه تشخیص؛ اضافه‌وزن ممکن است با خطر بیشتر برخی مشکلات متابولیک همراه باشد. دربارهٔ تغذیه، فعالیت بدنی، خطرهای متابولیک و آزمایش‌های مرتبط با پزشک صحبت کنید.', 'Your BMI is in the overweight range. This is a screening measure, not a diagnosis; overweight may be associated with a higher risk of some metabolic problems. Discuss nutrition, physical activity, metabolic risks and related tests with your doctor.')
            : L('BMI شما در محدودهٔ چاقی است. این شاخص یک غربالگری است، نه تشخیص؛ چاقی ممکن است با خطر بیشتر برخی مشکلات متابولیک همراه باشد. برای ارزیابی خطرهای متابولیک و گفت‌وگو دربارهٔ برنامهٔ کنترل وزن با پزشک صحبت کنید.', 'Your BMI is in the obesity range. This is a screening measure, not a diagnosis; obesity may be associated with a higher risk of some metabolic problems. Talk with your doctor about assessing metabolic risks and planning weight management.');
      const nextStep = bandKey === 'under'
        ? L('دربارهٔ وضعیت تغذیه و علت وزن پایین با پزشک صحبت کنید.', 'Talk with your doctor about nutritional status and possible causes of low weight.')
        : bandKey === 'normal'
          ? L('برای حفظ وزن و پیگیری دوره‌ای با پزشک صحبت کنید.', 'Talk with your doctor about maintaining weight and routine follow-up.')
          : bandKey === 'over'
            ? L('دربارهٔ تغذیه، فعالیت بدنی و خطرهای متابولیک با پزشک صحبت کنید.', 'Talk with your doctor about nutrition, physical activity and metabolic risks.')
            : L('برای ارزیابی خطرهای متابولیک و برنامهٔ کنترل وزن با پزشک مشورت کنید.', 'Discuss metabolic-risk assessment and a weight-management plan with your doctor.');
      const pro = [
        proSection(L('مدل و محاسبه', 'MODEL & CALCULATION'), `<p lang="en" dir="ltr">BMI = ${weight} / (${(height / 100).toFixed(2)})² = ${bmi.toFixed(1)} kg/m²</p><p>${L('وزن بر حسب کیلوگرم و قد بر حسب متر در فرمول وارد می‌شوند؛ نتیجه بر حسب kg/m² گزارش می‌شود.', 'Weight is entered in kilograms and height in metres; the result is reported in kg/m².')}</p>`),
        proSection(L('آستانه‌ها و طبقه‌بندی', 'THRESHOLDS & CLASSIFICATION'), `<p>${L('WHO: <۱۸٫۵ کمبود وزن، ۱۸٫۵–۲۴٫۹ وزن طبیعی، ۲۵–۲۹٫۹ اضافه‌وزن، ≥۳۰ چاقی. آستانه‌های Asian-Pacific (۲۳ و ۲۷٫۵) در برخی جمعیت‌ها به‌عنوان نقاط اقدام بهداشتی استفاده می‌شوند و آستانهٔ تشخیصی نیستند.', 'WHO: <18.5 underweight, 18.5–24.9 normal weight, 25–29.9 overweight, ≥30 obesity. Asian-Pacific action points (23 and 27.5) are used in some populations for public-health action and are not diagnostic thresholds.')}</p>`),
        proSection(L('محدودیت‌ها و کاربرد بالینی', 'LIMITATIONS & CLINICAL USE'), `<p>${L('BMI یک غربالگری ساده است، نه تشخیص بیماری. توزیع چربی، تودهٔ عضلانی، سن و قومیت را در نظر نمی‌گیرد و برای کودکان، بارداری و ورزشکاران حرفه‌ای مناسب نیست. وزن در محدودهٔ طبیعی به‌تنهایی سلامت متابولیک را تضمین نمی‌کند؛ ارزیابی بالینی ممکن است شامل فشار خون، قند و چربی خون و سایر شاخص‌ها باشد.', 'BMI is a simple screening measure, not a diagnosis. It does not account for fat distribution, muscle mass, age or ethnicity and is not suitable for children, pregnancy or professional athletes. A normal BMI alone does not guarantee metabolic health; clinical assessment may include blood pressure, glucose, lipids and other measures.')}</p>`),
        proSection(L('منبع', 'REFERENCE'), `<p lang="en" dir="ltr">WHO classification; WHO Expert Consultation, Lancet 2004 (Asian-Pacific action points).</p>`)
      ].join('');
      const links = `<a class="calc-result-link" href="#test/fbs">${L('برگهٔ FBS', 'FBS sheet')}</a><a class="calc-result-link" href="#test/lipid">${L('برگهٔ Lipid', 'Lipid sheet')}</a>`;
      renderResult(resultMarkup({
        value: fa(bmi.toFixed(1)), unit: 'kg/m²', band, tone, plain, limit: meta.limitPublic, nextStep, pro, links,
        scaleHtml: renderCalcScale('bmi', { value: bmi, valueLabel: fa(bmi.toFixed(1)), activeIndex }),
        relatedHtml: renderCalcRelated('bmi', bandKey)
      }));
    });
  }

  /* ---------- eGFR CKD-EPI 2021 ---------- */
  function renderEgfr() {
    const meta = CALC_META.egfr;
    const formEl = $('#calcForm');
    formEl.innerHTML = `${formTitle(meta)}
      <form novalidate>
        <div class="calc-fields">
          ${field(L('جنسیت', 'Sex'), 'egfrSex', '', { select: `<option value="female">${L('زن', 'Female')}</option><option value="male">${L('مرد', 'Male')}</option>` })}
          ${field(L('سن (۱۸ تا ۱۱۰ سال)', 'Age (18–110 years)'), 'egfrAge', L('سال', 'years'), { placeholder: L('مثلاً ۴۵', 'e.g. 45') })}
          ${field(L('واحد کراتینین', 'Creatinine unit'), 'egfrCrUnit', '', { select: '<option value="mg">mg/dL</option><option value="umol">µmol/L</option>' })}
          ${field(L('کراتینین سرم', 'Serum creatinine'), 'egfrCr', 'mg/dL', { placeholder: L('مثلاً ۱٫۰', 'e.g. 1.0') })}
        </div>
        ${formActions()}
      </form>`;
    $('#calcResultPanel').innerHTML = emptyResult();
    const unitSelect = $('#egfrCrUnit');
    const updateUnit = () => {
      const el = $('#egfrCrUnitUnit');
      if (el) el.textContent = unitSelect?.value === 'umol' ? 'µmol/L' : 'mg/dL';
    };
    if (unitSelect) unitSelect.addEventListener('change', updateUnit);
    updateUnit();
    bindReset();
    $('form', formEl).addEventListener('submit', (event) => {
      event.preventDefault();
      clearErrors();
      const errors = [];
      const sex = $('#egfrSex')?.value === 'female' ? 'female' : 'male';
      const unit = unitSelect?.value === 'umol' ? 'umol' : 'mg';
      const age = validateNumber(errors, 'egfrAge', L('سن', 'Age'), 18, 110);
      const rawCr = validateNumber(errors, 'egfrCr', L('کراتینین', 'Creatinine'), unit === 'umol' ? 17.7 : 0.2, unit === 'umol' ? 1326 : 15);
      if (errors.length) {
        showErrors(errors);
        return;
      }
      const scr = unit === 'umol' ? rawCr / 88.4 : rawCr;
      const kappa = sex === 'female' ? 0.7 : 0.9;
      const alpha = sex === 'female' ? -0.241 : -0.302;
      const ratio = scr / kappa;
      const egfr = 142 * Math.pow(Math.min(ratio, 1), alpha) * Math.pow(Math.max(ratio, 1), -1.200) * Math.pow(0.9938, age) * (sex === 'female' ? 1.012 : 1);
      const rounded = Math.round(egfr);
      let stage;
      let band;
      let tone;
      let bandKey;
      let activeIndex;
      if (rounded >= 90) { stage = 'G1'; bandKey = 'g1'; activeIndex = 5; band = L('G1 — طبیعی یا بالا', 'G1 — normal or high'); tone = 'normal'; }
      else if (rounded >= 60) { stage = 'G2'; bandKey = 'g2'; activeIndex = 4; band = L('G2 — کاهش خفیف', 'G2 — mild decrease'); tone = 'normal'; }
      else if (rounded >= 45) { stage = 'G3a'; bandKey = 'g3a'; activeIndex = 3; band = L('G3a — کاهش خفیف تا متوسط', 'G3a — mild to moderate decrease'); tone = 'warn'; }
      else if (rounded >= 30) { stage = 'G3b'; bandKey = 'g3b'; activeIndex = 2; band = L('G3b — کاهش متوسط تا شدید', 'G3b — moderate to severe decrease'); tone = 'warn'; }
      else if (rounded >= 15) { stage = 'G4'; bandKey = 'g4'; activeIndex = 1; band = L('G4 — کاهش شدید', 'G4 — severe decrease'); tone = 'danger'; }
      else { stage = 'G5'; bandKey = 'g5'; activeIndex = 0; band = L('G5 — نارسایی کلیه', 'G5 — kidney failure'); tone = 'danger'; }
      const plain = rounded >= 60
        ? L(`eGFR شما ${faNum(rounded)} mL/min/1.73m² است؛ مرحلهٔ ${stage}. G1/G2 بدون شواهد آسیب کلیوی به‌تنهایی CKD نیستند. برای تشخیص بیماری کلیوی مزمن، کاهش عملکرد باید حداقل ۳ ماه ادامه داشته باشد و آلبومین ادرار هم بررسی شود. eGFR طبیعی به‌تنهایی آسیب کلیوی را رد نمی‌کند؛ این عدد برآورد است و دربارهٔ آن با پزشک صحبت کنید.`, `Your eGFR is ${faNum(rounded)} mL/min/1.73m²; stage ${stage}. G1/G2 alone are not CKD without evidence of kidney damage. CKD requires reduced function for at least 3 months plus urine albumin assessment. A normal eGFR alone does not rule out kidney damage; this is an estimate, so discuss it with your doctor.`)
        : L(`eGFR شما ${faNum(rounded)} mL/min/1.73m² است؛ مرحلهٔ ${stage} نشان‌دهندهٔ کاهش عملکرد کلیه است. این برآورد تشخیص نیست؛ برای بررسی علت و برنامهٔ مراقبت با پزشک صحبت کنید.`, `Your eGFR is ${faNum(rounded)} mL/min/1.73m²; stage ${stage} indicates reduced kidney function. This estimate is not a diagnosis; talk with your doctor about the cause and a care plan.`);
      const nextStep = rounded >= 60
        ? L('دربارهٔ تکرار آزمایش، بررسی آلبومین ادرار و پیگیری دوره‌ای با پزشک صحبت کنید.', 'Talk with your doctor about repeat testing, urine albumin assessment and routine follow-up.')
        : rounded >= 30
          ? L('این نتیجه را با پزشک مرور کنید؛ بررسی علت، تکرار آزمایش و ارزیابی کلیه‌ها ممکن است لازم باشد.', 'Review this result with your doctor; assessment of the cause, repeat testing and kidney evaluation may be needed.')
          : L('مرور این نتیجه با پزشک در اولویت است؛ ارزیابی علت و برنامهٔ مراقبت لازم است.', 'Reviewing this result with your doctor is a priority; assessment of the cause and a care plan are needed.');
      const pro = [
        proSection(L('مدل و محاسبه', 'MODEL & CALCULATION'), `<p lang="en" dir="ltr">eGFR = 142 × min(Scr/κ,1)^α × max(Scr/κ,1)^−1.200 × 0.9938^age × ${sex === 'female' ? '1.012' : '1.000'} = ${egfr.toFixed(1)} mL/min/1.73m²</p><p>κ = <span lang="en">${kappa}</span>${L('، ', ', ')}α = <span lang="en">${alpha}</span>${L('؛ Scr = ', '; Scr = ')}${faDecimal(scr.toFixed(2))} mg/dL${unit === 'umol' ? L(' (از µmol/L تقسیم بر ۸۸٫۴ شد)', ' (converted from µmol/L by dividing by 88.4)') : ''}. ${L('معادلهٔ بدون نژاد CKD-EPI 2021 از کراتینین سرم، سن و جنس استفاده می‌کند.', 'The race-free CKD-EPI 2021 equation uses serum creatinine, age and sex.')}</p>`),
        proSection(L('مرحله‌بندی KDIGO', 'KDIGO STAGING'), `<p>${L('G1 ≥۹۰، G2 ۶۰–۸۹، G3a ۴۵–۵۹، G3b ۳۰–۴۴، G4 ۱۵–۲۹، G5 <۱۵ mL/min/1.73m². CKD به ≥۳ ماه اختلال و ارزیابی آلبومین ادرار یا سایر نشانه‌های آسیب کلیوی نیاز دارد؛ G1/G2 تنها با شواهد آسیب کلیوی CKD محسوب می‌شوند.', 'G1 ≥90, G2 60–89, G3a 45–59, G3b 30–44, G4 15–29, G5 <15 mL/min/1.73m². CKD requires ≥3 months of impairment plus albuminuria assessment or other markers of kidney damage; G1/G2 count as CKD only with evidence of kidney damage.')}</p>`),
        proSection(L('اعتبار و محدودیت‌ها', 'VALIDITY & LIMITATIONS'), `<p>${L('این برآورد در بیماری حاد کلیه، کراتینین ناپایدار، بارداری، دیالیز یا تودهٔ عضلانی/رژیم غذایی بسیار غیرمعمول تفسیر نمی‌شود. برای تنظیم دوز دارو از این عدد به‌تنهایی استفاده نکنید؛ ارزیابی بالینی و سایر شاخص‌ها لازم است.', 'This estimate is not interpreted in acute kidney injury, unstable creatinine, pregnancy, dialysis or extreme muscle mass/diet. Do not use this number alone to adjust drug doses; clinical assessment and other measures are needed.')}</p>`),
        proSection(L('منبع', 'REFERENCE'), `<p lang="en" dir="ltr">Inker LA et al., NEJM 2021 (CKD-EPI 2021 creatinine).</p>`)
      ].join('');
      const links = `<a class="calc-result-link" href="#test/creat">${L('برگهٔ کراتینین', 'Creatinine sheet')}</a><a class="calc-result-link" href="#test/ua">${L('برگهٔ آنالیز ادرار', 'Urinalysis sheet')}</a>`;
      renderResult(resultMarkup({
        value: faNum(rounded), unit: 'mL/min/1.73m²', band, tone, plain, limit: meta.limitPublic, nextStep, pro, links,
        scaleHtml: renderCalcScale('egfr', { value: rounded, valueLabel: faNum(rounded), activeIndex }),
        relatedHtml: renderCalcRelated('egfr', bandKey)
      }));
    });
  }

  function initTools() {
    initTooltip();
    initAi();
    initCalculators();
  }

  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', initTools);
  else initTools();
})();
