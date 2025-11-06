const audioPlayer = document.querySelector("#audio-player");
const btns = document.querySelectorAll(".btn");

for (let i=0; i<btns.length; i++) {
    let clickCount = 0;
    btns[i].addEventListener("click", function() {
        if (document.activeElement === btns[0]) {
            if (clickCount < 1) {
                audioPlayer.play();
                clickCount++;
            } else {
                audioPlayer.pause();
                clickCount = 0;
            }
        } else {
            audioPlayer.pause()
            audioPlayer.currentTime = 0;
        }

    });
}