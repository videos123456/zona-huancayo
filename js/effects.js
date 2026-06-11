const container = document.getElementById("particles");

function createStar(){

    const star = document.createElement("div");
    star.classList.add("star");

    const size = Math.random() * 2.5 + 0.5;

    star.style.width = size + "px";
    star.style.height = size + "px";

    star.style.left = Math.random() * window.innerWidth + "px";

    star.style.top = window.innerHeight + "px";

    const duration = Math.random() * 6 + 3;

    star.style.animationDuration = duration + "s";

    container.appendChild(star);

    setTimeout(() => {
        star.remove();
    }, duration * 1000);
}

setInterval(createStar, 40);