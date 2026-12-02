const menuButton = document.querySelector(".menu-toggle");
const navigation = document.querySelector(".primary-nav");

if (menuButton && navigation) {
  menuButton.addEventListener("click", () => {
    const isOpen = menuButton.getAttribute("aria-expanded") === "true";
    menuButton.setAttribute("aria-expanded", String(!isOpen));
    navigation.classList.toggle("open", !isOpen);
  });

  navigation.addEventListener("click", (event) => {
    if (event.target.closest("a")) {
      menuButton.setAttribute("aria-expanded", "false");
      navigation.classList.remove("open");
    }
  });
}

const joinForm = document.querySelector("#join-form");
const formStatus = document.querySelector("#form-status");

if (joinForm && formStatus) {
  joinForm.addEventListener("submit", (event) => {
    event.preventDefault();
    if (!joinForm.reportValidity()) return;
    formStatus.textContent = "入力内容を確認しました。送信機能を有効にするには、フォームサービスの設定が必要です。";
  });
}
