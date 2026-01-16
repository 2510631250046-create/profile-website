function openContact() {
    document.getElementById("contactDrawer").classList.add("active");
    document.getElementById("overlay").classList.add("active");
}

function closeContact() {
    document.getElementById("contactDrawer").classList.remove("active");
    document.getElementById("overlay").classList.remove("active");
}

function scrollToSection(id) {
    document.getElementById(id).scrollIntoView({
        behavior: "smooth"
    });
}
