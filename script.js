const seal = document.getElementById("seal");
const intro = document.getElementById("intro");
const slider = document.getElementById("slider");

seal.addEventListener("click", () => {
    intro.style.display = "none";
    startSlider();
});

let index = 0;

function startSlider() {
    setInterval(() => {
        index++;
        if(index > 4) index = 0;
        slider.style.transform = `translateX(-${index * 100}vw)`;
    }, 4000);
}

/* 💖 Floating Hearts */
const hearts = document.querySelector(".hearts");

setInterval(() => {
    const heart = document.createElement("span");
    heart.innerHTML = "💖";
    heart.style.left = Math.random() * 100 + "vw";
    heart.style.fontSize = Math.random() * 20 + 20 + "px";
    hearts.appendChild(heart);

    setTimeout(() => {
        heart.remove();
    }, 6000);
}, 300);
