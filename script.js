let navbar = document.getElementById("navbar");


window.addEventListener("scroll", () => {
    if (window.scrollY > 3) {
        navbar.classList.add("isShadow");

    } else {
        navbar.classList.remove("isShadow");
    }
});