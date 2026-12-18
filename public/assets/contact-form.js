(() => {
  "use strict";

  const ENDPOINT = "https://ssgform.com/s/i3Xzxs4QqThG";
  const TOPICS = [
    "企業イベント・社内行事",
    "ホテル・商業施設",
    "自治体・公共施設",
    "広告・映像の楽曲制作",
    "ミュージシャン派遣のみ",
    "イベントの音楽企画",
    "講演・研修・ワークショップ",
    "まだ決まっていない・相談したい",
  ];
  const TIMINGS = ["1か月以内", "2〜3か月先", "半年以上先", "未定"];
  const AREAS = ["大阪", "その他関西", "関西以外", "未定"];
  const STEP_NAMES = { 1: "相談内容", 2: "時期・エリア", 3: "その他の内容・連絡先", 4: "確認" };

  function chipGroup(name, items, type) {
    return items
      .map(
        (item) =>
          `<label class="cf-chip"><input type="${type}" name="${name}" value="${item}"><span class="cf-chip-text">${item}</span><span class="cf-chip-mark" aria-hidden="true"></span></label>`
      )
      .join("");
  }

  const overlay = document.createElement("div");
  overlay.className = "cf-overlay";
  overlay.hidden = true;
  overlay.innerHTML = `
<div class="cf-modal" role="dialog" aria-modal="true" aria-labelledby="cf-title">
  <div class="cf-head">
    <div>
      <p class="cf-eyebrow">Contact</p>
      <h2 id="cf-title">まずは、ざっくり<br>お聞かせください。</h2>
    </div>
    <button class="cf-close" type="button" aria-label="閉じる">×</button>
  </div>
  <div class="cf-progress" aria-hidden="true"><span></span><span></span><span></span><span></span></div>
  <p class="cf-step-label"></p>
  <form class="cf-form" method="post" action="${ENDPOINT}" novalidate>
    <section class="cf-step" data-step="1">
      <h3>どんなご相談ですか？<span class="cf-req">必須・複数選択可</span></h3>
      <p class="cf-hint">近いものを選んでください。企画が固まっていない段階でも大丈夫です。</p>
      <div class="cf-chip-grid">${chipGroup("相談内容", TOPICS, "checkbox")}</div>
      <p class="cf-error" data-error="1" role="alert">相談内容を1つ以上選んでください。</p>
    </section>
    <section class="cf-step" data-step="2">
      <h3>希望時期<span class="cf-opt">任意</span></h3>
      <p class="cf-hint">ざっくりで構いません。もう一度押すと選択を解除できます。</p>
      <div class="cf-chip-grid">${chipGroup("希望時期", TIMINGS, "radio")}</div>
      <h3 class="cf-subhead">場所・エリア<span class="cf-opt">任意</span></h3>
      <p class="cf-hint">開催や納品の場所のイメージです。</p>
      <div class="cf-chip-grid">${chipGroup("場所・エリア", AREAS, "radio")}</div>
    </section>
    <section class="cf-step" data-step="3">
      <h3>その他の内容・連絡先</h3>
      <p class="cf-hint">決まっていること、気になっていることなど、自由にお書きください。</p>
      <div class="cf-field">
        <label for="cf-message">その他の内容<span class="cf-opt">任意</span></label>
        <textarea id="cf-message" name="その他の内容" placeholder="例）来春の周年イベントで、懇親会に生演奏を入れたいと考えています。規模は100名ほどです。"></textarea>
      </div>
      <div class="cf-field">
        <label for="cf-name">お名前<span class="cf-opt">任意</span></label>
        <input type="text" id="cf-name" name="お名前" autocomplete="name" placeholder="山田 太郎">
      </div>
      <div class="cf-field">
        <label for="cf-company">会社名<span class="cf-opt">任意</span></label>
        <input type="text" id="cf-company" name="会社名" autocomplete="organization" placeholder="株式会社〇〇">
      </div>
      <div class="cf-field">
        <label for="cf-email">メールアドレス<span class="cf-req">必須</span></label>
        <input type="email" id="cf-email" name="メールアドレス" autocomplete="email" placeholder="you@example.co.jp" required>
      </div>
      <p class="cf-error" data-error="3" role="alert">メールアドレスを正しく入力してください。</p>
    </section>
    <section class="cf-step" data-step="4">
      <h3>入力内容の確認</h3>
      <p class="cf-hint">内容をご確認のうえ、送信してください。お問い合わせ後は、まず打ち合わせを行い、内容に応じてお見積もりをご提案します。受付確認の自動返信メールをお送りします。</p>
      <dl class="cf-summary"></dl>
      <label class="cf-consent">
        <input type="checkbox" name="プライバシーポリシーへの同意" value="同意する" required>
        <span><a href="/privacy/" target="_blank" rel="noopener">プライバシーポリシー</a>に同意します<span class="cf-req">必須</span></span>
      </label>
      <p class="cf-error" data-error="4" role="alert">プライバシーポリシーへの同意が必要です。</p>
      <p class="cf-privacy">ご入力いただいた個人情報は、お問い合わせへの対応以外の目的には使用しません。メールでのご相談も可能です：<a href="mailto:hamasaki@bassment.co.jp">hamasaki@bassment.co.jp</a></p>
    </section>
    <div class="cf-foot">
      <button class="cf-back" type="button">← 戻る</button>
      <button class="cf-next" type="button"><span class="cf-next-label">次へ</span><span aria-hidden="true">→</span></button>
      <button class="cf-submit" type="submit" hidden><span>この内容で送信する</span><span aria-hidden="true">↗</span></button>
    </div>
  </form>
</div>`;
  document.body.appendChild(overlay);

  const form = overlay.querySelector(".cf-form");
  const modal = overlay.querySelector(".cf-modal");
  const stepLabel = overlay.querySelector(".cf-step-label");
  const backBtn = overlay.querySelector(".cf-back");
  const nextBtn = overlay.querySelector(".cf-next");
  const nextLabel = overlay.querySelector(".cf-next-label");
  const submitBtn = overlay.querySelector(".cf-submit");
  const consent = form.querySelector('[name="プライバシーポリシーへの同意"]');
  let step = 1;
  let lastFocused = null;
  let submitted = false;

  function checkedValues(name) {
    return [...form.querySelectorAll(`input[name="${name}"]:checked`)].map((input) => input.value);
  }
  function fieldValue(name) {
    const field = form.querySelector(`[name="${name}"]`);
    return field ? field.value.trim() : "";
  }
  function showError(n, show) {
    const error = overlay.querySelector(`[data-error="${n}"]`);
    if (error) error.classList.toggle("show", show);
  }

  function render() {
    overlay.querySelectorAll(".cf-step").forEach((section) => {
      section.classList.toggle("active", Number(section.dataset.step) === step);
    });
    overlay.querySelectorAll(".cf-progress span").forEach((bar, index) => {
      bar.classList.toggle("done", index < step);
    });
    stepLabel.textContent = step < 4 ? `Step ${step} / 3 — ${STEP_NAMES[step]}` : "入力内容の確認";
    backBtn.disabled = step === 1;
    nextBtn.hidden = step === 4;
    submitBtn.hidden = step !== 4;
    nextLabel.textContent = step === 3 ? "入力内容を確認する" : "次へ";
    modal.scrollTop = 0;
  }

  function buildSummary() {
    const rows = [
      ["相談内容", checkedValues("相談内容").join("、")],
      ["希望時期", checkedValues("希望時期")[0] || "未定・未記入"],
      ["場所・エリア", checkedValues("場所・エリア")[0] || "未定・未記入"],
      ["その他の内容", fieldValue("その他の内容") || "（未記入）"],
      ["お名前", fieldValue("お名前") || "（未記入）"],
      ["会社名", fieldValue("会社名") || "（未記入）"],
      ["メールアドレス", fieldValue("メールアドレス")],
    ];
    const summary = overlay.querySelector(".cf-summary");
    summary.innerHTML = rows.map(([term]) => `<div><dt>${term}</dt><dd></dd></div>`).join("");
    summary.querySelectorAll("dd").forEach((dd, index) => {
      dd.textContent = rows[index][1];
    });
  }

  function open() {
    lastFocused = document.activeElement;
    overlay.hidden = false;
    requestAnimationFrame(() => overlay.classList.add("open"));
    document.body.style.overflow = "hidden";
    render();
    overlay.querySelector(".cf-close").focus();
  }
  function close() {
    overlay.classList.remove("open");
    overlay.hidden = true;
    document.body.style.overflow = "";
    if (lastFocused && typeof lastFocused.focus === "function") lastFocused.focus();
  }

  overlay.querySelector(".cf-close").addEventListener("click", close);
  overlay.addEventListener("click", (event) => {
    if (event.target === overlay) close();
  });
  document.addEventListener("keydown", (event) => {
    if (overlay.hidden) return;
    if (event.key === "Escape") close();
    if (event.key === "Tab") {
      const focusable = [...modal.querySelectorAll("button:not([disabled]):not([hidden]), input, textarea, a[href]")].filter(
        (element) => element.offsetParent !== null
      );
      if (!focusable.length) return;
      const first = focusable[0];
      const last = focusable[focusable.length - 1];
      if (event.shiftKey && document.activeElement === first) {
        event.preventDefault();
        last.focus();
      } else if (!event.shiftKey && document.activeElement === last) {
        event.preventDefault();
        first.focus();
      }
    }
  });

  // Radio chips: clicking the selected one again clears it (optional fields).
  form.querySelectorAll('input[type="radio"]').forEach((radio) => {
    radio.addEventListener("click", () => {
      if (radio.dataset.wasChecked === "true") {
        radio.checked = false;
        radio.dataset.wasChecked = "false";
      } else {
        form.querySelectorAll(`input[name="${radio.name}"]`).forEach((other) => {
          other.dataset.wasChecked = other === radio ? "true" : "false";
        });
      }
    });
  });
  form.querySelectorAll('input[name="相談内容"]').forEach((checkbox) => {
    checkbox.addEventListener("change", () => showError(1, false));
  });
  form.querySelector('[name="メールアドレス"]').addEventListener("input", () => showError(3, false));
  consent.addEventListener("change", () => showError(4, false));

  nextBtn.addEventListener("click", () => {
    if (step === 1 && checkedValues("相談内容").length === 0) {
      showError(1, true);
      return;
    }
    if (step === 3) {
      const email = fieldValue("メールアドレス");
      if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
        showError(3, true);
        form.querySelector('[name="メールアドレス"]').focus();
        return;
      }
      buildSummary();
    }
    step = Math.min(4, step + 1);
    render();
  });
  backBtn.addEventListener("click", () => {
    step = Math.max(1, step - 1);
    render();
  });

  form.addEventListener("submit", (event) => {
    if (submitted) {
      event.preventDefault();
      return;
    }
    if (checkedValues("相談内容").length === 0) {
      event.preventDefault();
      step = 1;
      render();
      showError(1, true);
      return;
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(fieldValue("メールアドレス"))) {
      event.preventDefault();
      step = 3;
      render();
      showError(3, true);
      return;
    }
    if (!consent.checked) {
      event.preventDefault();
      showError(4, true);
      consent.focus();
      return;
    }
    submitted = true;
    submitBtn.disabled = true;
    submitBtn.querySelector("span").textContent = "送信中…";
  });

  document.querySelectorAll("[data-contact-form-open]").forEach((trigger) => {
    trigger.addEventListener("click", (event) => {
      event.preventDefault();
      open();
    });
  });

  if (location.hash === "#contact-form") open();
})();
