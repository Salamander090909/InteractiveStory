window.addEventListener("load", () => {
    const music = document.getElementById("bgMusic");
    music.volume = 0.4;

    const playPromise = music.play();

    if (playPromise !== undefined) {
        playPromise.catch(() => {
          
            document.addEventListener("click", () => {
                music.play();
            }, { once: true });
        });
    }
});

const btn = document.getElementById("nextBtn");
const img1 = document.getElementById("img1");
const img2 = document.getElementById("img2");
const extraText = document.getElementById("chooseText"); 

btn.addEventListener("click", () => {
    img1.style.display = "none";
    img2.style.display = "block";

    setTimeout(() => {
        extraText.classList.remove("chooseTextHidden");
    }, 2000);
});

