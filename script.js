document.addEventListener("DOMContentLoaded", function () {
    var header = document.querySelector(".site-header");

    function updateHeaderHeight() {
        if (!header) {
            return;
        }
        document.documentElement.style.setProperty("--header-height", header.offsetHeight + "px");
    }

    function headerOffset() {
        return header ? header.offsetHeight : 0;
    }

    function updateFooterClearance() {
        var footer = document.querySelector(".site-footer");
        var spacer = document.getElementById("scroll-spacer");
        if (spacer) {
            spacer.remove();
        }
        if (!footer) {
            return;
        }

        document.body.style.paddingBottom = footer.offsetHeight + 98 + "px";
    }

    function updateFooterVisibility() {
        var footer = document.querySelector(".site-footer");
        if (!footer) {
            return;
        }

        var scrolledToBottom = window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 4;
        footer.classList.toggle("is-visible", scrolledToBottom);
    }

    function scrollToSection(id) {
        var section = document.getElementById(id);
        if (!section) {
            return;
        }

        updateFooterClearance();
        var title = section.querySelector("h2") || section;
        var top = titleNaturalTop(title) + window.scrollY - headerOffset();
        window.scrollTo(0, Math.max(0, top));
        updateStuckTitle();
        top = titleNaturalTop(title) + window.scrollY - headerOffset();
        window.scrollTo(0, Math.max(0, top));
        updateStuckTitle();
        updateFooterVisibility();
    }

    function titleNaturalTop(title) {
        var space = title.previousElementSibling;
        if (title.classList.contains("is-stuck") && space && space.classList.contains("title-stick-space")) {
            return space.getBoundingClientRect().top;
        }
        return title.getBoundingClientRect().top;
    }

    function updateStuckTitle() {
        var titles = document.querySelectorAll(".page h2");
        if (!titles.length) {
            return;
        }

        var headerBottom = headerOffset();
        var current = titles[0];
        titles.forEach(function (title) {
            if (titleNaturalTop(title) <= headerBottom + 1) {
                current = title;
            }
        });

        titles.forEach(function (title) {
            var shouldStick = title === current && titleNaturalTop(title) <= headerBottom + 1;
            setTitleStuck(title, shouldStick);
        });
    }

    function setTitleStuck(title, shouldStick) {
        var space = title.previousElementSibling;
        if (!space || !space.classList.contains("title-stick-space")) {
            space = null;
        }

        if (shouldStick) {
            if (!title.classList.contains("is-stuck")) {
                var rect = title.getBoundingClientRect();
                var style = window.getComputedStyle(title);
                space = document.createElement("span");
                space.className = "title-stick-space";
                space.style.height = rect.height + "px";
                space.style.marginTop = style.marginTop;
                space.style.marginBottom = style.marginBottom;
                title.parentNode.insertBefore(space, title);
                title.classList.add("is-stuck");
            }
            var page = document.querySelector(".page");
            var pageRect = page.getBoundingClientRect();
            title.style.left = pageRect.left + 16 + "px";
            title.style.width = pageRect.width - 32 + "px";
            return;
        }

        title.classList.remove("is-stuck");
        title.style.left = "";
        title.style.width = "";
        if (space) {
            space.remove();
        }
    }

    function scrollToCurrentHash() {
        var id = (location.hash || "").replace("#", "");
        if (id) {
            scrollToSection(id);
        }
    }

    updateHeaderHeight();
    updateFooterClearance();
    updateStuckTitle();
    updateFooterVisibility();
    window.addEventListener("scroll", function () {
        updateStuckTitle();
        updateFooterVisibility();
    }, { passive: true });
    window.addEventListener("resize", function () {
        updateHeaderHeight();
        updateFooterClearance();
        updateStuckTitle();
        updateFooterVisibility();
    });
    window.addEventListener("hashchange", scrollToCurrentHash);
    if (location.hash) {
        window.requestAnimationFrame(scrollToCurrentHash);
    }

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
        updateHeaderHeight();
    }

    menuButton.addEventListener("click", function () {
        setMenu(!nav.classList.contains("open"));
    });

    document.addEventListener("keydown", function (event) {
        if (event.key === "Escape" && nav.classList.contains("open")) {
            setMenu(false);
            menuButton.focus();
        }
    });

    document.addEventListener("click", function (event) {
        if (!nav.classList.contains("open")) {
            return;
        }
        if (nav.contains(event.target) || menuButton.contains(event.target)) {
            return;
        }
        setMenu(false);
    });

    nav.querySelectorAll("a").forEach(function (link) {
        link.addEventListener("click", function (event) {
            var href = link.getAttribute("href") || "";
            var hashIndex = href.indexOf("#");
            setMenu(false);
            if (hashIndex === -1) {
                return;
            }

            var id = href.slice(hashIndex + 1);
            if (!document.getElementById(id)) {
                return;
            }

            event.preventDefault();
            if (location.hash !== "#" + id) {
                history.pushState(null, "", "#" + id);
            }
            scrollToSection(id);
        });
    });

    window.addEventListener("resize", function () {
        if (window.innerWidth >= 700) {
            setMenu(false);
        }
    });
});
