/* =========================================================
   DRUK DAILY
   Accessible Local News Reader
   JavaScript
   ========================================================= */


/* ================= FONT SIZE ================= */

const increaseFontBtn =
    document.getElementById("increaseFont");

const decreaseFontBtn =
    document.getElementById("decreaseFont");


increaseFontBtn.addEventListener("click", increaseTextSize);

decreaseFontBtn.addEventListener("click", decreaseTextSize);


function increaseTextSize() {

    document.body.classList.add("large-text");

}


function decreaseTextSize() {

    document.body.classList.remove("large-text");

}



/* ================= LINE SPACING ================= */

const spacingBtn =
    document.getElementById("increaseSpacing");


spacingBtn.addEventListener("click", function () {

    document.body.classList.toggle("extra-spacing");

});



/* ================= HIGH CONTRAST ================= */

const contrastBtn =
    document.getElementById("contrastBtn");


contrastBtn.addEventListener("click", toggleContrast);


function toggleContrast() {

    document.body.classList.toggle("high-contrast");

}



/* ================= READ ALOUD ================= */

const readBtn =
    document.getElementById("readBtn");

const stopReadBtn =
    document.getElementById("stopRead");


readBtn.addEventListener("click", readPage);

stopReadBtn.addEventListener("click", stopReading);


function readPage() {

    if (!("speechSynthesis" in window)) {

        alert(
            "Sorry, your browser does not support text-to-speech."
        );

        return;
    }


    window.speechSynthesis.cancel();


    const mainContent =
        document.getElementById("main-content");


    const text =
        mainContent.innerText;


    const speech =
        new SpeechSynthesisUtterance(text);


    speech.rate = 0.85;

    speech.pitch = 1;

    speech.volume = 1;


    window.speechSynthesis.speak(speech);

}


function stopReading() {

    if ("speechSynthesis" in window) {

        window.speechSynthesis.cancel();

    }

}



/* ================= SEARCH ================= */

const searchInput =
    document.getElementById("searchInput");

const searchBtn =
    document.getElementById("searchBtn");


searchBtn.addEventListener("click", searchNews);


searchInput.addEventListener("keydown", function (event) {

    if (event.key === "Enter") {

        searchNews();

    }

});


function searchNews() {

    const searchTerm =
        searchInput.value
            .trim()
            .toLowerCase();


    const cards =
        document.querySelectorAll(".news-card");


    if (searchTerm === "") {

        cards.forEach(function (card) {

            card.style.display = "";

        });

        return;

    }


    cards.forEach(function (card) {

        const cardText =
            card.innerText.toLowerCase();


        if (cardText.includes(searchTerm)) {

            card.style.display = "";

        } else {

            card.style.display = "none";

        }

    });

}



/* ================= KEYBOARD ACCESSIBILITY ================= */

document.addEventListener("keydown", function (event) {

    /* Alt + H = High Contrast */

    if (event.altKey && event.key.toLowerCase() === "h") {

        toggleContrast();

    }


    /* Alt + R = Read Aloud */

    if (event.altKey && event.key.toLowerCase() === "r") {

        readPage();

    }


    /* Escape = Stop Reading */

    if (event.key === "Escape") {

        stopReading();

    }

});



/* ================= READ STORY BUTTON ================= */

const readStoryButtons =
    document.querySelectorAll(".read-story");


readStoryButtons.forEach(function (button) {

    button.addEventListener("click", function () {

        const story =
            this.closest(".main-story");


        const title =
            story.querySelector("h2").innerText;


        alert(
            "Full article: " + title +
            "\n\nThis is a prototype article page for the Accessible Local News Reader."
        );

    });

});



/* ================= SAVE ACCESSIBILITY SETTINGS ================= */

function saveSettings() {

    localStorage.setItem(
        "largeText",
        document.body.classList.contains("large-text")
    );


    localStorage.setItem(
        "highContrast",
        document.body.classList.contains("high-contrast")
    );


    localStorage.setItem(
        "extraSpacing",
        document.body.classList.contains("extra-spacing")
    );

}


function loadSettings() {

    if (
        localStorage.getItem("largeText")
        === "true"
    ) {

        document.body.classList.add("large-text");

    }


    if (
        localStorage.getItem("highContrast")
        === "true"
    ) {

        document.body.classList.add("high-contrast");

    }


    if (
        localStorage.getItem("extraSpacing")
        === "true"
    ) {

        document.body.classList.add("extra-spacing");

    }

}


loadSettings();



/* Save settings whenever accessibility buttons are used */

increaseFontBtn.addEventListener(
    "click",
    saveSettings
);


decreaseFontBtn.addEventListener(
    "click",
    saveSettings
);


spacingBtn.addEventListener(
    "click",
    saveSettings
);


contrastBtn.addEventListener(
    "click",
    saveSettings
);