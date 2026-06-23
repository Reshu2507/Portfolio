document.addEventListener("DOMContentLoaded", () => {

    const navLinks = document.querySelectorAll(".nav-link");

    navLinks.forEach(link => {
        link.addEventListener("click", e => {
            e.preventDefault();

            const target = document.querySelector(
                link.getAttribute("href")
            );

            if(target){
                target.scrollIntoView({
                    behavior:"smooth"
                });
            }
        });
    });

    const skillTabs = document.querySelectorAll(".skills-tab-btn");
    const panes = document.querySelectorAll(".skills-pane");

    skillTabs.forEach(tab => {
        tab.addEventListener("click", () => {

            skillTabs.forEach(btn =>
                btn.classList.remove("active")
            );

            panes.forEach(p =>
                p.classList.remove("active")
            );

            tab.classList.add("active");

            const target = document.getElementById(
                "pane-" + tab.dataset.target
            );

            if(target){
                target.classList.add("active");
            }
        });
    });

});
const skillTabs = document.querySelectorAll(".skills-tab-btn");
const panes = document.querySelectorAll(".skills-pane");

skillTabs.forEach(tab => {
    tab.addEventListener("click", () => {

        skillTabs.forEach(btn =>
            btn.classList.remove("active")
        );

        panes.forEach(p =>
            p.classList.remove("active")
        );

        tab.classList.add("active");

        document
            .getElementById("pane-" + tab.dataset.target)
            .classList.add("active");
    });
});