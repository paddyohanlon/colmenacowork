document.addEventListener("DOMContentLoaded", () => {
  const menuToggleEl = document.getElementById("navbar-burger");
  const menuMenuEl = document.getElementById("main-menu");

  menuToggleEl.addEventListener("click", () => {
    if (menuToggleEl.ariaExpanded === "false") {
      menuToggleEl.ariaExpanded = "true";
    } else {
      menuToggleEl.ariaExpanded = "false";
    }

    menuToggleEl.classList.toggle("is-active");
    menuMenuEl.classList.toggle("is-invisible-mobile");
  });

  document.querySelectorAll(".youtube-facade").forEach((facadeEl) => {
    facadeEl.addEventListener("click", () => {
      const playerEl = document.createElement("iframe");
      playerEl.className = "youtube-player";
      playerEl.src = `https://www.youtube-nocookie.com/embed/${facadeEl.dataset.youtubeId}?autoplay=1`;
      playerEl.title = facadeEl.dataset.youtubeTitle;
      playerEl.width = "560";
      playerEl.height = "315";
      playerEl.allow =
        "accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share";
      playerEl.allowFullscreen = true;
      playerEl.setAttribute("frameborder", "0");
      facadeEl.replaceWith(playerEl);
      playerEl.focus();
    });
  });
});
