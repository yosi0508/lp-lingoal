/**
 * Lingoal LP — main.js
 *
 * 1. ハンバーガーメニューの開閉
 * 2. スクロールに応じたヘッダーの見た目変更
 * 3. IntersectionObserver によるスクロール連動フェードイン
 * 4. 「トップへ戻る」ボタンの表示制御
 * 5. フォームのクライアントサイドバリデーション
 *
 * 外部ライブラリは使用していません（バニラJS / 約150行）。
 */
(function () {
  'use strict';

  /* ---------------------------------------------------------
     1. ハンバーガーメニュー
     --------------------------------------------------------- */
  const nav = document.getElementById('nav');
  const navToggle = document.getElementById('navToggle');

  function closeNav() {
    if (!nav || !navToggle) return;
    nav.classList.remove('is-open');
    navToggle.setAttribute('aria-expanded', 'false');
    navToggle.setAttribute('aria-label', 'メニューを開く');
  }

  if (nav && navToggle) {
    navToggle.addEventListener('click', function () {
      const willOpen = !nav.classList.contains('is-open');
      nav.classList.toggle('is-open', willOpen);
      navToggle.setAttribute('aria-expanded', String(willOpen));
      navToggle.setAttribute('aria-label', willOpen ? 'メニューを閉じる' : 'メニューを開く');
    });

    // メニュー内のリンクを押したら閉じる
    nav.addEventListener('click', function (e) {
      if (e.target.closest('a')) closeNav();
    });

    // Esc キーで閉じる
    document.addEventListener('keydown', function (e) {
      if (e.key === 'Escape') closeNav();
    });

    // PC幅に戻ったときに状態をリセット
    const mq = window.matchMedia('(min-width: 900px)');
    const onChange = function (e) { if (e.matches) closeNav(); };
    mq.addEventListener ? mq.addEventListener('change', onChange) : mq.addListener(onChange);
  }

  /* ---------------------------------------------------------
     2 & 4. スクロール連動（ヘッダー / トップへ戻る）
     rAF でスロットリングして負荷を抑える
     --------------------------------------------------------- */
  const header = document.getElementById('siteHeader');
  const toTop = document.getElementById('toTop');
  let ticking = false;

  function onScroll() {
    const y = window.scrollY;
    if (header) header.classList.toggle('is-scrolled', y > 8);
    if (toTop) toTop.classList.toggle('is-visible', y > 600);
    ticking = false;
  }

  window.addEventListener('scroll', function () {
    if (!ticking) {
      window.requestAnimationFrame(onScroll);
      ticking = true;
    }
  }, { passive: true });
  onScroll();

  /* ---------------------------------------------------------
     3. スクロール連動フェードイン
     --------------------------------------------------------- */
  const revealTargets = document.querySelectorAll('[data-reveal]');
  const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  if (prefersReduced || !('IntersectionObserver' in window)) {
    revealTargets.forEach(function (el) { el.classList.add('is-revealed'); });
  } else {
    const io = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry, i) {
        if (!entry.isIntersecting) return;
        // 同時に入ってきた要素は少しずつ遅らせて動かす
        setTimeout(function () {
          entry.target.classList.add('is-revealed');
        }, i * 80);
        io.unobserve(entry.target);
      });
    }, { rootMargin: '0px 0px -12% 0px', threshold: 0.12 });

    revealTargets.forEach(function (el) { io.observe(el); });
  }

  /* ---------------------------------------------------------
     5. フォームバリデーション
     --------------------------------------------------------- */
  const form = document.getElementById('trialForm');
  if (!form) return;

  const success = document.getElementById('formSuccess');
  const RULES = {
    name:      { msg: 'お名前を入力してください。' },
    email:     { msg: 'メールアドレスを入力してください。', pattern: /^[^\s@]+@[^\s@]+\.[^\s@]+$/, patternMsg: 'メールアドレスの形式が正しくありません。' },
    preferred: { msg: '希望日時を選択してください。' },
    agree:     { msg: 'プライバシーポリシーへの同意が必要です。' }
  };

  function errorBox(name) {
    return form.querySelector('[data-error-for="' + name + '"]');
  }

  function validateField(name) {
    const field = form.elements[name];
    const rule = RULES[name];
    if (!field || !rule) return true;

    const value = field.type === 'checkbox' ? field.checked : field.value.trim();
    let message = '';

    if (!value) {
      message = rule.msg;
    } else if (rule.pattern && !rule.pattern.test(value)) {
      message = rule.patternMsg;
    }

    const box = errorBox(name);
    if (box) box.textContent = message;
    field.setAttribute('aria-invalid', message ? 'true' : 'false');
    return !message;
  }

  // 一度エラーを出した項目は、入力しながら再判定する
  Object.keys(RULES).forEach(function (name) {
    const field = form.elements[name];
    if (!field) return;
    const evt = field.type === 'checkbox' ? 'change' : 'input';
    field.addEventListener('blur', function () { validateField(name); });
    field.addEventListener(evt, function () {
      if (field.getAttribute('aria-invalid') === 'true') validateField(name);
    });
  });

  form.addEventListener('submit', function (e) {
    e.preventDefault(); // デモのため送信はしない

    let firstInvalid = null;
    Object.keys(RULES).forEach(function (name) {
      const ok = validateField(name);
      if (!ok && !firstInvalid) firstInvalid = form.elements[name];
    });

    if (firstInvalid) {
      if (success) success.hidden = true;
      firstInvalid.focus();
      return;
    }

    if (success) {
      success.hidden = false;
      success.scrollIntoView({ behavior: prefersReduced ? 'auto' : 'smooth', block: 'center' });
    }
    form.reset();
  });
})();
