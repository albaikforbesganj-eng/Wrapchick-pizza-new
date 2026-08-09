document.addEventListener("DOMContentLoaded", function () {

    /* ==========================
           MOBILE MENU
    ========================== */

    const menuBtn = document.querySelector(".menu-btn");
    const navLinks = document.querySelector(".nav-links");

    if (menuBtn && navLinks) {

        menuBtn.addEventListener("click", function () {

            navLinks.classList.toggle("active");

            if (navLinks.classList.contains("active")) {

                menuBtn.innerHTML =
                    '<i class="fa-solid fa-xmark"></i>';

            } else {

                menuBtn.innerHTML =
                    '<i class="fa-solid fa-bars"></i>';

            }

        });

    }


    /* ==========================
             REELS SLIDER
    ========================== */

    const reelsContainer =
        document.getElementById("reelsContainer");

    const reelNext =
        document.getElementById("reelNext");

    const reelPrev =
        document.getElementById("reelPrev");


    if (reelsContainer && reelNext && reelPrev) {

        reelNext.addEventListener("click", function () {

            const reelCard =
                reelsContainer.querySelector(".reel-card");

            if (!reelCard) return;

            const gap = 20;

            const scrollAmount =
                reelCard.offsetWidth + gap;

            reelsContainer.scrollBy({

                left: scrollAmount,

                behavior: "smooth"

            });

        });


        reelPrev.addEventListener("click", function () {

            const reelCard =
                reelsContainer.querySelector(".reel-card");

            if (!reelCard) return;

            const gap = 20;

            const scrollAmount =
                reelCard.offsetWidth + gap;

            reelsContainer.scrollBy({

                left: -scrollAmount,

                behavior: "smooth"

            });

        });

    }


    /* ==========================
          REEL VIDEO PLAY
    ========================== */

    const reelCards =
        document.querySelectorAll(".reel-card");

    reelCards.forEach(function (card) {

        const video = card.querySelector("video");
        const playButton = card.querySelector(".reel-play");

        if (!video) return;


        /* Click video */

        card.addEventListener("click", function () {

            if (video.paused) {

                video.play();

                if (playButton) {
                    playButton.style.opacity = "0";
                }

            } else {

                video.pause();

                if (playButton) {
                    playButton.style.opacity = "1";
                }

            }

        });

    });

});

/* ==========================
        OUTLET SLIDER
========================== */

const outletContainer =
    document.getElementById("outletContainer");

const outletNext =
    document.getElementById("outletNext");

if (outletContainer && outletNext) {

    outletNext.addEventListener("click", function () {

        const outletCard =
            outletContainer.querySelector(".outlet-card");

        if (!outletCard) return;

        const gap = 20;

        const scrollAmount =
            outletCard.offsetWidth + gap;

        outletContainer.scrollBy({

            left: scrollAmount * 3,

            behavior: "smooth"

        });

    });

}

/* ==========================
      FEEDBACK SLIDER
========================== */

const feedbackContainer =
    document.getElementById("feedbackContainer");

const feedbackNext =
    document.getElementById("feedbackNext");


if (feedbackContainer && feedbackNext) {

    feedbackNext.addEventListener("click", function () {

        const feedbackCard =
            feedbackContainer.querySelector(".feedback-card");

        if (!feedbackCard) return;

        const gap = 25;

        const scrollAmount =
            feedbackCard.offsetWidth + gap;

        feedbackContainer.scrollBy({

            left: scrollAmount * 2,

            behavior: "smooth"

        });

    });

}