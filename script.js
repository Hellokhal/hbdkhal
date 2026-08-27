/* =========================================
   OPEN BIRTHDAY
========================================= */

function openBirthday() {

    // Pastikan halaman berada di paling atas
    window.scrollTo({
        top: 0,
        left: 0,
        behavior: "instant"
    });

    const opening =
        document.getElementById("openingScreen");

    const main =
        document.getElementById("mainContent");

    const gift =
        document.getElementById("giftBox");


    // Animasi gift
    if (gift) {
        gift.classList.add("gift-open");
    }


    setTimeout(() => {

        // Hilangkan opening screen
        opening.classList.add("hide");

        // Tampilkan website utama
        main.classList.add("show");

        // Tetap di paling atas
        window.scrollTo({
            top: 0,
            left: 0,
            behavior: "instant"
        });

        // Confetti
        createConfetti(50);

    }, 700);

}


/* =========================================
   SCROLL TO MESSAGE
========================================= */

function goToMessage() {

    const message =
        document.getElementById("message");

    if (!message) return;

    message.scrollIntoView({
        behavior: "smooth"
    });

}


/* =========================================
   OLD MAKE WISH MESSAGE
========================================= */

function makeWish() {

    const message =
        document.getElementById("wishMessage");

    if (!message) return;

    message.innerHTML =
        "✨ Your wish has been sent to the universe... ✨";

    createConfetti(35);

}


/* =========================================
   FINAL SURPRISE
========================================= */

function finalSurprise() {

    const modal =
        document.getElementById("surpriseModal");

    if (!modal) return;

    modal.classList.add("active");

    document.body.style.overflow = "hidden";

    createConfetti(100);

}


/* =========================================
   CLOSE MODAL
========================================= */

function closeModal() {

    const modal =
        document.getElementById("surpriseModal");

    if (!modal) return;

    modal.classList.remove("active");

    document.body.style.overflow = "";

}


/* =========================================
   CLOSE MODAL WHEN CLICKING OUTSIDE
========================================= */

const surpriseModal =
    document.getElementById("surpriseModal");

if (surpriseModal) {

    surpriseModal.addEventListener(
        "click",
        function(event) {

            if (event.target === this) {

                closeModal();

            }

        }
    );

}


/* =========================================
   ESC KEY
========================================= */

document.addEventListener(
    "keydown",
    function(event) {

        if (event.key === "Escape") {

            closeModal();

            closeWishLetter();

        }

    }
);


/* =========================================
   CONFETTI
========================================= */

function createConfetti(amount) {

    const symbols = [
        "✦",
        "✧",
        "♡",
        "♥",
        "✿"
    ];


    for (
        let i = 0;
        i < amount;
        i++
    ) {

        const confetti =
            document.createElement("div");


        confetti.classList.add(
            "confetti"
        );


        confetti.innerHTML =
            symbols[
                Math.floor(
                    Math.random() *
                    symbols.length
                )
            ];


        confetti.style.left =
            Math.random() * 100 + "vw";


        confetti.style.fontSize =
            (Math.random() * 12 + 8) + "px";


        confetti.style.animationDuration =
            (Math.random() * 2 + 2) + "s";


        confetti.style.animationDelay =
            Math.random() * .8 + "s";


        document.body.appendChild(
            confetti
        );


        setTimeout(() => {

            confetti.remove();

        }, 4500);

    }

}


/* =========================================
   RANDOM FLOATING HEARTS
========================================= */

function createHeart() {

    const heart =
        document.createElement("div");


    heart.innerHTML = "♡";


    heart.style.position =
        "fixed";

    heart.style.left =
        Math.random() * 100 + "vw";

    heart.style.bottom =
        "-30px";

    heart.style.fontSize =
        Math.random() * 20 + 12 + "px";

    heart.style.color =
        "#e88ca7";

    heart.style.opacity =
        ".35";

    heart.style.pointerEvents =
        "none";

    heart.style.zIndex =
        "2";


    heart.style.transition =
        "transform 6s linear, opacity 6s";


    document.body.appendChild(
        heart
    );


    setTimeout(() => {

        heart.style.transform =
            `translateY(-110vh) rotate(${Math.random() * 180}deg)`;

        heart.style.opacity =
            "0";

    }, 100);


    setTimeout(() => {

        heart.remove();

    }, 6500);

}


setInterval(
    createHeart,
    1800
);


/* =========================================
   SCROLL REVEAL
========================================= */

const revealElements =
    document.querySelectorAll(
        ".birthday-card, .memory-card, .section-title, .cake-content, .final-content"
    );


const revealObserver =
    new IntersectionObserver(
        (entries) => {

            entries.forEach(
                entry => {

                    if (
                        entry.isIntersecting
                    ) {

                        entry.target.style.opacity =
                            "1";

                        entry.target.style.transform =
                            "translateY(0)";

                        revealObserver.unobserve(
                            entry.target
                        );

                    }

                }
            );

        },
        {
            threshold: .15
        }
    );


revealElements.forEach(
    element => {

        element.style.opacity =
            "0";

        element.style.transform =
            "translateY(40px)";

        element.style.transition =
            "opacity 1s ease, transform 1s ease";


        revealObserver.observe(
            element
        );

    }
);


/* =========================================
   PARALLAX PHOTO
========================================= */

document
    .querySelectorAll(".memory-card")
    .forEach(card => {

        card.addEventListener(
            "mousemove",
            function(e) {

                const rect =
                    card.getBoundingClientRect();


                const x =
                    e.clientX -
                    rect.left;


                const y =
                    e.clientY -
                    rect.top;


                const rotateX =
                    ((y / rect.height) - .5) * -5;


                const rotateY =
                    ((x / rect.width) - .5) * 5;


                card.style.transform =
                    `perspective(700px)
                     rotateX(${rotateX}deg)
                     rotateY(${rotateY}deg)
                     translateY(-8px)`;

            }
        );


        card.addEventListener(
            "mouseleave",
            function() {

                card.style.transform =
                    "";

            }
        );

    });


/* =========================================
   OPEN WISH LETTER
========================================= */

function openWishLetter() {

    const overlay =
        document.getElementById(
            "wishOverlay"
        );

    const letter =
        document.getElementById(
            "wishLetter"
        );

    const input =
        document.getElementById(
            "wishInput"
        );

    const sendButton =
        document.getElementById(
            "sendWishButton"
        );


    if (!overlay || !letter) return;


    /*
       Bersihkan state animasi lama
    */

    letter.classList.remove(
        "sending",
        "fly"
    );


    if (sendButton) {

        sendButton.disabled =
            false;

    }


    /*
       Tampilkan overlay
    */

    overlay.classList.add(
        "active"
    );


    /*
       Kunci scroll halaman
    */

    document.body.classList.add(
        "modal-open"
    );

    document.body.style.overflow =
        "hidden";


    /*
       Fokus ke textarea
    */

    setTimeout(() => {

        if (input) {

            input.focus();

        }

    }, 500);

}


/* =========================================
   CLOSE WISH LETTER
========================================= */

function closeWishLetter() {

    const overlay =
        document.getElementById(
            "wishOverlay"
        );

    const letter =
        document.getElementById(
            "wishLetter"
        );


    if (!overlay) return;


    /*
       Hapus semua state animasi
    */

    if (letter) {

        letter.classList.remove(
            "sending",
            "fly"
        );

    }


    overlay.classList.remove(
        "active"
    );

    overlay.classList.remove(
        "sending"
    );


    /*
       Kembalikan scroll
    */

    document.body.classList.remove(
        "modal-open"
    );

    document.body.style.overflow =
        "";

}


/* =========================================
   CHARACTER COUNTER
========================================= */

const wishInput =
    document.getElementById(
        "wishInput"
    );

const characterCount =
    document.getElementById(
        "characterCount"
    );

const sendWishButton =
    document.getElementById(
        "sendWishButton"
    );


if (
    wishInput &&
    characterCount &&
    sendWishButton
) {

    wishInput.addEventListener(
        "input",
        function() {

            const length =
                wishInput.value.length;


            characterCount.textContent =
                `${length} / 250`;


            if (length > 0) {

                sendWishButton.classList.add(
                    "show"
                );

            } else {

                sendWishButton.classList.remove(
                    "show"
                );

            }

        }
    );

}


/* =========================================
   SEND WISH
========================================= */

function sendWish() {

    const letter =
        document.getElementById(
            "wishLetter"
        );

    const overlay =
        document.getElementById(
            "wishOverlay"
        );


    /*
       Pastikan elemen ada
    */

    if (
        !letter ||
        !overlay ||
        !wishInput ||
        !sendWishButton
    ) {

        return;

    }


    /*
       Jangan kirim kalau kosong
    */

    if (
        wishInput.value.trim() === ""
    ) {

        wishInput.focus();

        return;

    }


    /*
       Cegah tombol diklik
       berkali-kali
    */

    if (
        sendWishButton.disabled
    ) {

        return;

    }


    /*
       Disable tombol
    */

    sendWishButton.disabled =
        true;


    /*
       Hilangkan fokus textarea
    */

    wishInput.blur();


    /*
       Bersihkan animasi sebelumnya
    */

    letter.classList.remove(
        "fly"
    );


    /*
       Mulai animasi
       SURAT MENUTUP
    */

    letter.classList.add(
        "sending"
    );


    overlay.classList.add(
        "sending"
    );


    /*
       Tunggu surat selesai menutup.
       Setelah itu baru terbang.
    */

    setTimeout(() => {

        /*
           Hapus animasi menutup
        */

        letter.classList.remove(
            "sending"
        );


        /*
           Mulai animasi surat terbang
        */

        letter.classList.add(
            "fly"
        );

    }, 1000);


    /*
       Tunggu sampai surat
       benar-benar terbang keluar
    */

    setTimeout(() => {

        /*
           Sembunyikan overlay
        */

        overlay.classList.remove(
            "active"
        );

        overlay.classList.remove(
            "sending"
        );


        /*
           Confetti
        */

        createConfetti(
            120
        );


        /*
           Floating hearts
        */

        for (
            let i = 0;
            i < 15;
            i++
        ) {

            setTimeout(
                createHeart,
                i * 100
            );

        }


        /*
           Reset surat
           setelah animasi selesai
        */

        setTimeout(() => {

            letter.classList.remove(
                "fly"
            );


            wishInput.value =
                "";


            characterCount.textContent =
                "0 / 250";


            sendWishButton.classList.remove(
                "show"
            );


            sendWishButton.disabled =
                false;


        }, 300);


        /*
           Kembalikan scroll
        */

        document.body.classList.remove(
            "modal-open"
        );

        document.body.style.overflow =
            "";


    }, 2900);

}