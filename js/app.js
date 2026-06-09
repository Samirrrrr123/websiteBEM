(function () {
  var toggle = document.querySelector(".navbar__toggle");
  var menu = document.querySelector(".navbar__menu");

  if (!toggle || !menu) return;

  toggle.addEventListener("click", function () {
    var isOpen = menu.classList.toggle("navbar__menu--visible");
    toggle.setAttribute("aria-expanded", isOpen ? "true" : "false");
  });

  menu.querySelectorAll(".navbar__item-link").forEach(function (link) {
    link.addEventListener("click", function () {
      menu.classList.remove("navbar__menu--visible");
      toggle.setAttribute("aria-expanded", "false");
    });
  });

  var form = document.querySelector(".feedback-form");
  if (form) {
    form.addEventListener("submit", function (e) {
      e.preventDefault();
      alert("Спасибо! Сообщение получено (учебная демо-форма).");
      form.reset();
    });
  }
})();
