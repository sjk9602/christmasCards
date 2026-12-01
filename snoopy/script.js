
/* ==============================
   CHRISTMAS SNOOPY WEBSITE
   ============================== */


/* PASSWORD */

// WORKSHOP: TEXT | Change the password students must enter to unlock the website.
const correctPassword = "1225";
let enteredPassword = "";

function pressKey(number) {
    if (enteredPassword.length >= 4) return;

    enteredPassword += number;
    updatePasswordDots();

    if (enteredPassword.length === 4) {
        setTimeout(checkPassword, 250);
    }
}

function clearPassword() {
    enteredPassword = "";
    updatePasswordDots();

    const message = document.getElementById("passwordMessage");
    if (message) {
        // WORKSHOP: TEXT | Customize the hint displayed below the password entry.
        message.textContent = "Hint: a very Christmas-y date 🎄";
    }
}

function updatePasswordDots() {
    const dots = document.querySelectorAll("#passwordDots span");

    dots.forEach((dot, index) => {
        dot.classList.toggle("filled", index < enteredPassword.length);
    });
}

function checkPassword() {
    const message = document.getElementById("passwordMessage");

    if (enteredPassword === correctPassword) {
        unlockSite();
    } else {
        if (message) {
            // WORKSHOP: TEXT | Change the message shown when someone enters the wrong password.
            message.textContent = "Oops! Try again ♡";
        }

        enteredPassword = "";
        updatePasswordDots();
    }
}

// WORKSHOP: INTERACTIONS | Handles keyboard input for the password screen.
document.addEventListener("keydown", function(event) {
    const lockScreen = document.getElementById("lockScreen");

    if (!lockScreen || lockScreen.classList.contains("unlocked")) return;

    if (/^[0-9]$/.test(event.key)) {
        pressKey(event.key);
    } else if (event.key === "Backspace") {
        clearPassword();
    } else if (event.key === "Enter") {
        checkPassword();
    }
});


/* UNLOCK ANIMATION */

// WORKSHOP: INTERACTIONS | Controls what happens when the correct password is entered.
function unlockSite() {
    const lock = document.getElementById("lockScreen");
    const main = document.getElementById("mainContent");
    const burst = document.getElementById("flowerBurst");

    if (lock.classList.contains("unlocked")) return;

    lock.classList.add("unlocked");
    main.classList.remove("hidden");
    main.style.opacity = "0";

    createFlowerBloom();
    burst.classList.add("active");

    setTimeout(() => {
        main.style.opacity = "1";
    }, 1000);

    setTimeout(() => {
        burst.classList.add("fade-out");
    }, 2500);

    setTimeout(() => {
        burst.classList.remove("active");
        burst.classList.remove("fade-out");
        lock.style.display = "none";

        startSnow();
        initializeNavigation();
        initializeTreasureHunt();
        updateReasonProgress();
    }, 3500);
}

// WORKSHOP: IMAGES | Replace these image paths to use different pictures in the unlock animation.
// WORKSHOP: LAYOUT | Adjust the number of rows and columns to change how many images appear.
function createFlowerBloom() {
    const burst = document.getElementById("flowerBurst");
    burst.innerHTML = "";

    const snoopyImages = [
        "images/snoopy-lights.png",
        "images/snoopy-reindeer.png",
        "images/snoopy-woodstock.png",
        "images/snoopy-flowers.png",
        "images/snoopy-doghouse.png"
    ];

    const columns = 5;
    const rows = 4;

    for (let i = 0; i < rows * columns; i++) {
        const img = document.createElement("img");

        img.src = snoopyImages[i % snoopyImages.length];
        img.className = "bloom-flower";
        img.alt = "";

        const row = Math.floor(i / columns);
        const col = i % columns;

        img.style.left = `${col * 20 + 2 + Math.random() * 5}%`;
        img.style.top = `${row * 24 + Math.random() * 5}%`;
        img.style.animationDelay = `${Math.random() * 0.8}s`;
        img.style.width = `${65 + Math.random() * 35}px`;
        img.style.height = img.style.width;

        burst.appendChild(img);
    }
}


/* NAVIGATION */

// WORKSHOP: INTERACTIONS | Highlights the navigation link for the section currently being viewed.
function initializeNavigation() {
    const sections = document.querySelectorAll("main .page");
    const navLinks = document.querySelectorAll(".nav-links a");

    if (!("IntersectionObserver" in window)) return;

    const observer = new IntersectionObserver(entries => {
        entries.forEach(entry => {
            if (!entry.isIntersecting) return;

            navLinks.forEach(link => {
                link.classList.toggle(
                    "active",
                    link.getAttribute("href") === `#${entry.target.id}`
                );
            });
        });
    }, {
        threshold: 0.25
    });

    sections.forEach(section => observer.observe(section));
}


/* MUSIC */

// WORKSHOP: INTERACTIONS | Controls the background music play and pause button.
let musicPlaying = false;

function toggleMusic() {
    const music = document.getElementById("backgroundMusic");
    const button = document.getElementById("musicButton");

    if (!music || !button) return;

    if (musicPlaying) {
        music.pause();
        button.textContent = "♫ Music";
        musicPlaying = false;
    } else {
        music.play().then(() => {
            button.textContent = "♫ Playing";
            musicPlaying = true;
        }).catch(() => {
            button.textContent = "♫ Try again";
        });
    }
}


/* SNOW */

// WORKSHOP: INTERACTIONS | Controls the falling snow animation.
let snowInterval = null;

function startSnow() {
    if (snowInterval) return;

    snowInterval = setInterval(createSnowflake, 350);
}

function createSnowflake() {
    const container = document.getElementById("snowContainer");
    if (!container) return;

    const snowflake = document.createElement("span");
    snowflake.className = "snowflake";

    // WORKSHOP: TEXT | Change the characters used for the falling snow.
    snowflake.textContent = Math.random() > 0.5 ? "❄" : "·";

    // WORKSHOP: LAYOUT | Adjust the random positions and sizes of the snowflakes.
    snowflake.style.left = `${Math.random() * 100}%`;
    snowflake.style.fontSize = `${8 + Math.random() * 12}px`;
    snowflake.style.opacity = `${0.35 + Math.random() * 0.55}`;
    snowflake.style.animationDuration = `${5 + Math.random() * 6}s`;

    container.appendChild(snowflake);

    setTimeout(() => snowflake.remove(), 12000);
}


/* TREASURE HUNT */

// WORKSHOP: INTERACTIONS | Tracks which hidden Snoopys have been discovered.
const foundSnoopys = new Set();

function initializeTreasureHunt() {
    updateTreasureTracker();
}

function findSnoopy(button, event) {
    if (event) {
        event.stopPropagation();
    }

    const snoopyId = button.dataset.snoopy;

    if (!snoopyId || foundSnoopys.has(snoopyId)) return;

    foundSnoopys.add(snoopyId);
    button.classList.add("found");

    updateTreasureTracker();

    if (foundSnoopys.size === 5) {
        setTimeout(openTreasureReward, 700);
    }
}

function updateTreasureTracker() {
    const count = document.getElementById("snoopyCount");
    const progress = document.getElementById("treasureProgress");
    const status = document.getElementById("treasureStatus");

    if (!count || !progress || !status) return;

    count.textContent = foundSnoopys.size;
    progress.style.width = `${(foundSnoopys.size / 5) * 100}%`;

    // WORKSHOP: TEXT | Customize the messages displayed as students find hidden Snoopys.
    if (foundSnoopys.size === 5) {
        status.textContent = "You found every Snoopy! 🎉";
    } else if (foundSnoopys.size === 0) {
        status.textContent = "Find all five hidden Snoopys!";
    } else {
        status.textContent = "Keep looking! You're doing great ♡";
    }
}

// WORKSHOP: INTERACTIONS | Shows a hint and scrolls the page to the next hidden Snoopy.
function showTreasureHint() {
    const hiddenSnoopys = document.querySelectorAll(".snoopy-hidden:not(.found)");

    if (hiddenSnoopys.length === 0) {
        document.getElementById("treasureStatus").textContent =
            "You found them all! 🎄";
        return;
    }

    const nextSnoopy = hiddenSnoopys[0];
    const hint = nextSnoopy.dataset.hint || "Look around the page!";

    document.getElementById("treasureStatus").textContent = hint;

    nextSnoopy.scrollIntoView({
        behavior: "smooth",
        block: "center"
    });
}

function openTreasureReward() {
    const reward = document.getElementById("treasureReward");

    if (!reward) return;

    reward.classList.add("active");
    reward.setAttribute("aria-hidden", "false");
}

function closeTreasureReward() {
    const reward = document.getElementById("treasureReward");

    if (!reward) return;

    reward.classList.remove("active");
    reward.setAttribute("aria-hidden", "true");
}


/* MEMORY LIGHTBOX */

// WORKSHOP: INTERACTIONS | Opens a larger view of a memory photo when it is clicked.
function openMemory(image) {
    const lightbox = document.getElementById("memoryLightbox");
    const lightboxImage = document.getElementById("lightboxImage");

    if (!lightbox || !lightboxImage) return;

    lightboxImage.src = image.src;
    lightbox.classList.add("active");
}

function closeMemory(event) {
    if (
        event &&
        event.target.id !== "memoryLightbox" &&
        !event.target.classList.contains("lightbox-close")
    ) {
        return;
    }

    const lightbox = document.getElementById("memoryLightbox");
    const lightboxImage = document.getElementById("lightboxImage");

    if (!lightbox || !lightboxImage) return;

    lightbox.classList.remove("active");
    lightboxImage.src = "";
}


/* REASONS */

// WORKSHOP: TEXT | Customize the messages displayed below the reasons cards.
function updateReasonProgress() {
    const cards = document.querySelectorAll(".reason-card");
    const counter = document.getElementById("reasonCounter");
    const progressBar = document.getElementById("reasonProgressBar");
    const message = document.getElementById("allReasonsMessage");

    if (!counter || !progressBar || !message) return;

    counter.textContent = `${cards.length} little reasons out of many ♡`;
    progressBar.style.width = "100%";
    message.textContent = "And there are still a million more.";
}


/* REASONS CARD FLIP */

// WORKSHOP: INTERACTIONS | Flips a reason card when someone clicks it.
function flipReason(card) {
    if (!card) return;

    const isFlipped = card.classList.toggle("flipped");

    card.setAttribute("aria-pressed", isFlipped);
}


/* FINAL GIFT */

// WORKSHOP: INTERACTIONS | Opens the gift box and reveals the final message.
function openFinalGift() {
    const gift = document.querySelector(".gift-box");
    const message = document.getElementById("finalGiftMessage");

    if (!gift || !message) return;

    gift.classList.add("opened");
    message.classList.add("show");
}


/* CLOSE OVERLAYS WITH ESCAPE */

// WORKSHOP: INTERACTIONS | Allows users to close popups and the memory lightbox with Escape.
document.addEventListener("keydown", function(event) {
    if (event.key === "Escape") {
        closeTreasureReward();

        const lightbox = document.getElementById("memoryLightbox");

        if (lightbox) {
            lightbox.classList.remove("active");

            const image = document.getElementById("lightboxImage");
            if (image) image.src = "";
        }
    }
});


/* INITIALIZE */

// WORKSHOP: INTERACTIONS | Initializes the treasure hunt when the page has finished loading.
document.addEventListener("DOMContentLoaded", function() {
    initializeTreasureHunt();
});
