/* ============================================================
   ONDO（온도）— main.js
   1) ヘッダーのスクロール影
   2) モバイルナビ（ハンバーガー）開閉
   3) スクロールフェードイン（IntersectionObserver）
   4) 予約フォームのクライアントバリデーション ＋ 送信UI
   ============================================================ */
(function () {
  'use strict';

  /* ---------- 1) ヘッダーの影＆トップへ戻るボタンの表示制御 ---------- */
  var header = document.querySelector('.site-header');
  var backToTop = document.getElementById('backToTop');
  var onScroll = function () {
    var y = window.scrollY;
    header.classList.toggle('is-scrolled', y > 10);
    if (backToTop) backToTop.classList.toggle('is-visible', y > 500);
  };
  window.addEventListener('scroll', onScroll, { passive: true });
  onScroll();

  /* #top（固定ヘッダー）はアンカーだけでは戻れないため、JSで最上部へスクロール */
  var reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  document.querySelectorAll('a[href="#top"]').forEach(function (link) {
    link.addEventListener('click', function (e) {
      e.preventDefault();
      window.scrollTo({ top: 0, behavior: reduceMotion ? 'auto' : 'smooth' });
    });
  });

  /* ---------- 2) モバイルナビ開閉 ---------- */
  var toggle = document.getElementById('navToggle');
  var nav = document.getElementById('globalNav');

  var closeNav = function () {
    toggle.classList.remove('is-open');
    nav.classList.remove('is-open');
    toggle.setAttribute('aria-expanded', 'false');
    toggle.setAttribute('aria-label', 'メニューを開く');
  };

  if (toggle && nav) {
    toggle.addEventListener('click', function () {
      var willOpen = !nav.classList.contains('is-open');
      toggle.classList.toggle('is-open', willOpen);
      nav.classList.toggle('is-open', willOpen);
      toggle.setAttribute('aria-expanded', String(willOpen));
      toggle.setAttribute('aria-label', willOpen ? 'メニューを閉じる' : 'メニューを開く');
    });

    // ナビ内リンクをタップしたら閉じる
    nav.querySelectorAll('a').forEach(function (link) {
      link.addEventListener('click', closeNav);
    });
  }

  /* ---------- 3) スクロールフェードイン ---------- */
  var fadeEls = document.querySelectorAll('.fade-in');
  if ('IntersectionObserver' in window && fadeEls.length) {
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) {
          entry.target.classList.add('is-visible');
          io.unobserve(entry.target);
        }
      });
    }, { threshold: 0.12, rootMargin: '0px 0px -8% 0px' });

    fadeEls.forEach(function (el) { io.observe(el); });
  } else {
    // 非対応環境では即表示
    fadeEls.forEach(function (el) { el.classList.add('is-visible'); });
  }

  /* ---------- 4) 予約フォーム ---------- */
  var form = document.getElementById('reserveForm');
  if (!form) return;

  var errorBox = document.getElementById('formError');
  var successBox = document.getElementById('formSuccess');
  var submitBtn = document.getElementById('submitBtn');

  /* --- 希望時間：15分刻みのスロットを生成 ---
     営業時間に合わせて下記を変更（START=開始 / END=最終受付 / STEP=刻み分） */
  var timeSelect = document.getElementById('reserveTime');
  if (timeSelect) {
    var START = 10 * 60;   // 10:00
    var END = 19 * 60 + 30; // 19:30（L.O.）
    var STEP = 15;          // 15分刻み
    var frag = document.createDocumentFragment();
    for (var m = START; m <= END; m += STEP) {
      var hh = String(Math.floor(m / 60)).padStart(2, '0');
      var mm = String(m % 60).padStart(2, '0');
      var opt = document.createElement('option');
      opt.value = hh + ':' + mm;
      opt.textContent = hh + ':' + mm;
      frag.appendChild(opt);
    }
    timeSelect.appendChild(frag);
  }

  // フィールドの妥当性を判定し .is-invalid を付け外し
  var validate = function () {
    var ok = true;
    form.querySelectorAll('input, select, textarea').forEach(function (el) {
      var field = el.closest('.form__field');
      if (!field) return;
      var valid = el.checkValidity();
      field.classList.toggle('is-invalid', !valid);
      if (!valid) ok = false;
    });
    return ok;
  };

  // 入力し直したらエラー表示を解除
  form.addEventListener('input', function (e) {
    var field = e.target.closest('.form__field');
    if (field && e.target.checkValidity()) {
      field.classList.remove('is-invalid');
    }
  });

  form.addEventListener('submit', function (e) {
    // クライアント側バリデーション
    if (!validate()) {
      e.preventDefault();
      errorBox.hidden = false;
      // 最初のエラー項目へスクロール
      var firstInvalid = form.querySelector('.form__field.is-invalid input, .form__field.is-invalid select');
      if (firstInvalid) firstInvalid.focus();
      return;
    }
    errorBox.hidden = true;

    /* --- 送信処理 ---
       action が未設定（プレースホルダ "REPLACE_ME"）の間はデモ動作として
       実送信を止め、受付完了表示に切り替える。
       Formspree等の正式エンドポイントを設定するとこの分岐を外れ、
       通常のPOST送信（外部サービス連携）が行われる。 */
    var isPlaceholder = /REPLACE_ME/.test(form.getAttribute('action') || '');
    if (isPlaceholder) {
      e.preventDefault();
      submitBtn.disabled = true;
      submitBtn.textContent = '送信しました';
      successBox.hidden = false;
      successBox.scrollIntoView({ behavior: 'smooth', block: 'center' });
    }
    // プレースホルダでない場合は、ブラウザ標準のPOST送信に委ねる
  });
})();
