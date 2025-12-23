// Dark mode
const toggle = document.getElementById("theme-toggle");
toggle.onclick = () => {
    document.body.classList.toggle("dark");
    toggle.textContent = document.body.classList.contains("dark") ? "☀️" : "🌙";
};

// Contact form validation
document.getElementById("contact-form").addEventListener("submit", function(e){
    e.preventDefault();
    const name = document.getElementById("name").value;
    const email = document.getElementById("email").value;
    const msg = document.getElementById("message").value;
    const info = document.getElementById("form-msg");

    if(name === "" || email === "" || msg === ""){
        info.textContent = "Please fill all fields!";
        info.style.color = "red";
    } else {
        info.textContent = "Message sent successfully!";
        info.style.color = "green";
        this.reset();
    }
});

// Scroll to top
const scrollBtn = document.getElementById("scrollTop");
window.onscroll = () => {
    scrollBtn.style.display = window.scrollY > 300 ? "block" : "none";
};
scrollBtn.onclick = () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
};
const words = ["Web Developer", "Programmer", "Java Learner"];
let i = 0, j = 0;
let isDeleting = false;
const typing = document.getElementById("typing");

function typeEffect() {
    typing.textContent = words[i].substring(0, j);

    if (!isDeleting && j < words[i].length) {
        j++;
    } else if (isDeleting && j > 0) {
        j--;
    } else {
        isDeleting = !isDeleting;
        if (!isDeleting) i = (i + 1) % words.length;
    }
    setTimeout(typeEffect, 150);
}
typeEffect();
