document.addEventListener("DOMContentLoaded", function () {
    var menuButton = document.getElementById("menu-toggle");
    var nav = document.getElementById("site-nav");
    if (!menuButton || !nav) {
        return;
    }

    function setMenu(open) {
        nav.classList.toggle("open", open);
        menuButton.setAttribute("aria-expanded", open ? "true" : "false");
        menuButton.textContent = open ? "✕" : "☰";
        menuButton.setAttribute("aria-label", open ? "Close menu" : "Open menu");
    }

    menuButton.addEventListener("click", function () {
        setMenu(!nav.classList.contains("open"));
    });

    nav.querySelectorAll("a").forEach(function (link) {
        link.addEventListener("click", function () {
            setMenu(false);
        });
    });

    window.addEventListener("resize", function () {
        if (window.innerWidth >= 700) {
            setMenu(false);
        }
    });
});
