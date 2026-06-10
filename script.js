// ページ内で使う要素を先に取得します。
const header = document.querySelector("[data-header]");
const nav = document.querySelector("[data-nav]");
const navToggle = document.querySelector("[data-nav-toggle]");
const filterButtons = document.querySelectorAll("[data-filter]");
const workCards = document.querySelectorAll("[data-category]");
const form = document.querySelector("[data-form]");
const formMessage = document.querySelector("[data-form-message]");

// スクロールしたらヘッダーの背景を白くします。
const updateHeader = () => {
  header.classList.toggle("is-scrolled", window.scrollY > 20);
};

// スマホメニューを閉じる処理です。
const closeNav = () => {
  nav.classList.remove("is-open");
  navToggle.classList.remove("is-active");
  header.classList.remove("is-open");
  document.body.classList.remove("is-nav-open");
  navToggle.setAttribute("aria-expanded", "false");
};

// スマホメニューの開閉ボタンです。
navToggle.addEventListener("click", () => {
  const isOpen = nav.classList.toggle("is-open");
  navToggle.classList.toggle("is-active", isOpen);
  header.classList.toggle("is-open", isOpen);
  document.body.classList.toggle("is-nav-open", isOpen);
  navToggle.setAttribute("aria-expanded", String(isOpen));
});

// メニューを押したら、移動後にスマホメニューを閉じます。
nav.querySelectorAll("a").forEach((link) => {
  link.addEventListener("click", closeNav);
});

window.addEventListener("scroll", updateHeader, { passive: true });
updateHeader();

// Worksのカテゴリー切り替えです。
filterButtons.forEach((button) => {
  button.addEventListener("click", () => {
    const filter = button.dataset.filter;

    filterButtons.forEach((item) => item.classList.toggle("is-active", item === button));
    workCards.forEach((card) => {
      card.classList.toggle("is-hidden", filter !== "all" && card.dataset.category !== filter);
    });
  });
});

// スクロールした時に、各要素をふわっと表示します。
const revealTargets = document.querySelectorAll(".section__head, .profile-card, .about__text, .skill-item, .work-card, .timeline__item, .contact-form");
revealTargets.forEach((target) => target.classList.add("reveal"));

const observer = new IntersectionObserver((entries) => {
  entries.forEach((entry) => {
    if (entry.isIntersecting) {
      entry.target.classList.add("is-visible");
      observer.unobserve(entry.target);
    }
  });
}, { threshold: 0.16 });

revealTargets.forEach((target) => observer.observe(target));

// 実際の送信はせず、入力内容の確認メッセージだけ表示します。
form.addEventListener("submit", (event) => {
  event.preventDefault();

  if (!form.checkValidity()) {
    formMessage.textContent = "未入力の項目をご確認ください。";
    form.reportValidity();
    return;
  }

  formMessage.textContent = "ありがとうございます。内容を確認しました。";
  form.reset();
});
